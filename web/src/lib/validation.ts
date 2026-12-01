import type { Address, Product } from "./types.ts";

export const phonePattern = /^[6-9]\d{9}$/;
export const pinPattern = /^[1-9]\d{5}$/;
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type Errors = Record<string, string>;

export function validateAddress(address: Address): Errors {
  const errors: Errors = {};
  if (address.name.trim().length < 2) errors.name = "Enter your name.";
  if (!phonePattern.test(address.phone))
    errors.phone = "Enter a 10-digit Indian mobile number starting 6 to 9.";
  if (!emailPattern.test(address.email.trim())) errors.email = "Enter a valid email address.";
  if (address.line1.trim().length < 5) errors.line1 = "Enter your house number and street.";
  if (address.city.trim().length < 2) errors.city = "Enter your city.";
  if (!pinPattern.test(address.pin)) errors.pin = "Enter a 6-digit PIN code.";
  return errors;
}

/** Demo rule only: real delivery zones are not confirmed. */
export const demoDeliverable = (pin: string) => pinPattern.test(pin) && pin.startsWith("110");

/** DESIGN.md section 11: what a product needs before it can be published. */
export function validateProduct(product: Product, others: Product[]): Errors {
  const errors: Errors = {};
  if (product.name.trim().length < 3) errors.name = "Enter a product name.";
  if (!Number.isInteger(product.pricePaise) || product.pricePaise <= 0)
    errors.price = "Enter a price above zero.";
  if (product.compareAtPaise !== undefined && product.compareAtPaise <= product.pricePaise)
    errors.compareAt = "The earlier price must be higher than the price, or left empty.";
  if (!product.pets.length) errors.pets = "Choose at least one pet.";
  if (!product.variants.length) errors.variants = "Add at least one variant.";
  const taken = new Set(
    others
      .filter((other) => other.id !== product.id)
      .flatMap((other) => other.variants.map((variant) => variant.sku.toUpperCase())),
  );
  for (const variant of product.variants) {
    const sku = variant.sku.trim().toUpperCase();
    if (!variant.label.trim()) errors[`${variant.id}-label`] = "Name this variant.";
    if (!sku) errors[`${variant.id}-sku`] = "Enter a SKU.";
    else if (taken.has(sku)) errors[`${variant.id}-sku`] = "This SKU is already used.";
    taken.add(sku);
    if (!Number.isInteger(variant.stock) || variant.stock < 0)
      errors[`${variant.id}-stock`] = "Stock must be a whole number, zero or more.";
    if (variant.pricePaise !== undefined && variant.pricePaise <= 0)
      errors[`${variant.id}-price`] = "Enter a price above zero, or leave it empty.";
  }
  return errors;
}
