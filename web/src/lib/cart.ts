import type { CartLine, Product, ProductVariant } from "./types.ts";

export const MAX_PER_LINE = 10;

export const lineKey = (productId: string, variantId: string) => `${productId}:${variantId}`;

export const unitPrice = (product: Product, variant?: ProductVariant) =>
  variant?.pricePaise ?? product.pricePaise;

export const maxQuantity = (variant: ProductVariant) =>
  Math.max(0, Math.min(MAX_PER_LINE, variant.stock));

export function findVariant(products: Product[], productId: string, variantId: string) {
  const product = products.find((item) => item.id === productId);
  return { product, variant: product?.variants.find((item) => item.id === variantId) };
}

/** Adds to the bag without ever exceeding stock. `added` is how many actually went in. */
export function addLine(
  lines: CartLine[],
  products: Product[],
  productId: string,
  variantId: string,
  quantity: number,
): { lines: CartLine[]; added: number } {
  const { product, variant } = findVariant(products, productId, variantId);
  if (!product || !variant || product.status !== "active" || quantity < 1)
    return { lines, added: 0 };
  const key = lineKey(productId, variantId);
  const existing = lines.find((line) => line.key === key);
  const held = existing?.quantity ?? 0;
  const next = Math.min(held + quantity, maxQuantity(variant));
  if (next <= held) return { lines, added: 0 };
  const line: CartLine = {
    key,
    productId,
    variantId,
    quantity: next,
    addedPricePaise: unitPrice(product, variant),
  };
  return {
    lines: existing ? lines.map((item) => (item.key === key ? line : item)) : [...lines, line],
    added: next - held,
  };
}

export function updateQuantity(lines: CartLine[], key: string, quantity: number) {
  if (quantity <= 0) return lines.filter((line) => line.key !== key);
  return lines.map((line) => (line.key === key ? { ...line, quantity } : line));
}

export type CartIssue =
  | { type: "unavailable" }
  | { type: "quantity"; available: number }
  | { type: "price"; was: number; now: number };

export interface ReviewedLine {
  line: CartLine;
  product?: Product;
  variant?: ProductVariant;
  unitPaise: number;
  totalPaise: number;
  issue?: CartIssue;
}

/** Checks every line against the current catalogue. Unavailable lines are never charged. */
export function reviewCart(lines: CartLine[], products: Product[]) {
  const reviewed: ReviewedLine[] = lines.map((line) => {
    const { product, variant } = findVariant(products, line.productId, line.variantId);
    if (!product || !variant || product.status !== "active" || variant.stock < 1)
      return {
        line,
        product,
        variant,
        unitPaise: 0,
        totalPaise: 0,
        issue: { type: "unavailable" },
      };
    const unitPaise = unitPrice(product, variant);
    let issue: CartIssue | undefined;
    if (line.quantity > maxQuantity(variant))
      issue = { type: "quantity", available: maxQuantity(variant) };
    else if (line.addedPricePaise !== unitPaise)
      issue = { type: "price", was: line.addedPricePaise, now: unitPaise };
    return { line, product, variant, unitPaise, totalPaise: unitPaise * line.quantity, issue };
  });
  return {
    lines: reviewed,
    subtotalPaise: reviewed.reduce((sum, item) => sum + item.totalPaise, 0),
    needsReview: reviewed.some((item) => item.issue),
  };
}

export const DEMO_DISCOUNT_CODE = "NODDY10";
export const DEMO_DELIVERY_PAISE = 9900;

export function quote(subtotalPaise: number, method: "delivery" | "pickup", code: string) {
  const shippingPaise = method === "delivery" && subtotalPaise > 0 ? DEMO_DELIVERY_PAISE : 0;
  const discountPaise =
    code.trim().toUpperCase() === DEMO_DISCOUNT_CODE ? Math.round(subtotalPaise * 0.1) : 0;
  return {
    subtotalPaise,
    shippingPaise,
    discountPaise,
    totalPaise: subtotalPaise + shippingPaise - discountPaise,
  };
}
