import type { CartLine, Product } from "./types";

export function lineKey(productId: string, variantId: string) {
  return `${productId}:${variantId}`;
}

export function addLine(lines: CartLine[], line: Omit<CartLine, "key">): CartLine[] {
  const key = lineKey(line.productId, line.variantId);
  const existing = lines.find((item) => item.key === key);
  return existing
    ? lines.map((item) =>
        item.key === key ? { ...item, quantity: item.quantity + line.quantity } : item,
      )
    : [...lines, { ...line, key }];
}

export function updateQuantity(lines: CartLine[], key: string, quantity: number) {
  if (quantity <= 0) return lines.filter((item) => item.key !== key);
  return lines.map((item) => (item.key === key ? { ...item, quantity } : item));
}

export function cartSubtotal(lines: CartLine[], products: Product[]) {
  return lines.reduce((sum, line) => {
    const product = products.find((item) => item.id === line.productId);
    const variant = product?.variants.find((item) => item.id === line.variantId);
    return (
      sum + (variant?.pricePaise ?? product?.pricePaise ?? line.addedPricePaise) * line.quantity
    );
  }, 0);
}

export function availableStock(product: Product, variantId: string) {
  return product.variants.find((variant) => variant.id === variantId)?.stock ?? 0;
}
