export type Category = "clothing" | "walk" | "sleep" | "play" | "care" | "treats" | "home";
export type Pet = "dog" | "cat";
export type ProductStatus = "active" | "draft" | "discontinued";

export interface ProductVariant {
  id: string;
  sku: string;
  label: string;
  size?: string;
  colour?: string;
  stock: number;
  /** Overrides the product price when set. */
  pricePaise?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  pets: Pet[];
  description: string;
  pricePaise: number;
  compareAtPaise?: number;
  status: ProductStatus;
  featured?: boolean;
  missingSecondImage?: boolean;
  variants: ProductVariant[];
  tags: string[];
}

export interface CartLine {
  key: string;
  productId: string;
  variantId: string;
  quantity: number;
  /** Unit price the customer last saw, used to flag later changes. */
  addedPricePaise: number;
}

export interface Address {
  name: string;
  phone: string;
  email: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pin: string;
}

export type ShippingMethod = "delivery" | "pickup";
export type PaymentState = "paid" | "pending" | "failed";
export type OrderStatus =
  "Awaiting payment" | "Payment failed" | "New" | "Packing" | "Shipped" | "Delivered" | "Cancelled";

/** A snapshot of what was bought, so later catalogue edits never change old orders. */
export interface OrderItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  sku: string;
  unitPricePaise: number;
  quantity: number;
}

export interface Refund {
  amountPaise: number;
  reason: string;
  at: string;
}

export interface OrderEvent {
  at: string;
  text: string;
}

export interface Order {
  token: string;
  id: string;
  createdAt: string;
  status: OrderStatus;
  payment: PaymentState;
  shippingMethod: ShippingMethod;
  items: OrderItem[];
  address: Address;
  subtotalPaise: number;
  shippingPaise: number;
  discountPaise: number;
  tracking?: { courier: string; reference: string };
  refunds: Refund[];
  history: OrderEvent[];
}

export type MovementReason =
  "receipt" | "reservation" | "sale" | "release" | "cancellation" | "return" | "correction";

export interface Movement {
  id: string;
  at: string;
  productId: string;
  variantId: string;
  sku: string;
  /** Change to available stock. A sale of reserved stock is zero. */
  change: number;
  reason: MovementReason;
  note?: string;
}

export interface StoreData {
  products: Product[];
  movements: Movement[];
  orders: Order[];
}
