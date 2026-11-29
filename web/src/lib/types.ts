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
  colours: string[];
  sizes: string[];
  tags: string[];
}

export interface CartLine {
  key: string;
  productId: string;
  variantId: string;
  quantity: number;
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

export interface DemoOrder {
  token: string;
  id: string;
  createdAt: string;
  status: "New" | "Packing" | "Shipped" | "Delivered" | "Cancelled";
  payment: "success" | "pending" | "failed" | "refunded";
  items: CartLine[];
  address: Address;
  subtotalPaise: number;
  shippingPaise: number;
  discountPaise: number;
  tracking?: string;
}

export interface CatalogueService {
  list(): Promise<Product[]>;
  getBySlug(slug: string): Promise<Product | null>;
  getById(id: string): Promise<Product | null>;
}

export interface CheckoutService {
  placeOrder(input: Omit<DemoOrder, "id" | "token" | "createdAt" | "status">): Promise<DemoOrder>;
}

export interface ContentService {
  getSetting(key: string): Promise<string | null>;
}

export interface StaffService {
  saveProduct(product: Product): Promise<Product>;
  updateOrder(token: string, patch: Partial<DemoOrder>): Promise<DemoOrder | null>;
}
