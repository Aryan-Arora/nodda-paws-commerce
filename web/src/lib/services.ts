import { activeProducts, demoProducts, getProduct, getProductById } from "./catalogue";
import type {
  CatalogueService,
  CheckoutService,
  ContentService,
  DemoOrder,
  Product,
  StaffService,
} from "./types";

const PRODUCTS_KEY = "nodda-demo-products-v1";
const ORDERS_KEY = "nodda-demo-orders-v1";

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(localStorage.getItem(key) ?? "") as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T) {
  if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(value));
}

export const catalogueService: CatalogueService = {
  async list() {
    return typeof window === "undefined"
      ? activeProducts
      : readLocal<Product[]>(PRODUCTS_KEY, demoProducts).filter((p) => p.status === "active");
  },
  async getBySlug(slug) {
    return (
      readLocal<Product[]>(PRODUCTS_KEY, demoProducts).find((p) => p.slug === slug) ??
      getProduct(slug)
    );
  },
  async getById(id) {
    return (
      readLocal<Product[]>(PRODUCTS_KEY, demoProducts).find((p) => p.id === id) ??
      getProductById(id)
    );
  },
};

export const checkoutService: CheckoutService = {
  async placeOrder(input) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    const now = new Date();
    const order: DemoOrder = {
      ...input,
      token: crypto.randomUUID(),
      id: `NP${now.getTime().toString().slice(-8)}`,
      createdAt: now.toISOString(),
      status: "New",
    };
    const orders = readLocal<DemoOrder[]>(ORDERS_KEY, []);
    writeLocal(ORDERS_KEY, [order, ...orders]);
    return order;
  },
};

export const contentService: ContentService = {
  async getSetting() {
    return null;
  },
};

export const staffService: StaffService = {
  async saveProduct(product) {
    const products = readLocal<Product[]>(PRODUCTS_KEY, demoProducts);
    const next = products.some((p) => p.id === product.id)
      ? products.map((p) => (p.id === product.id ? product : p))
      : [product, ...products];
    writeLocal(PRODUCTS_KEY, next);
    return product;
  },
  async updateOrder(token, patch) {
    const orders = readLocal<DemoOrder[]>(ORDERS_KEY, []);
    const existing = orders.find((order) => order.token === token);
    if (!existing) return null;
    const updated = { ...existing, ...patch };
    writeLocal(
      ORDERS_KEY,
      orders.map((order) => (order.token === token ? updated : order)),
    );
    return updated;
  },
};

export const demoStorage = { PRODUCTS_KEY, ORDERS_KEY, readLocal, writeLocal };
