import type { Category, Product, ProductVariant } from "./types";

const categories: Category[] = ["clothing", "walk", "sleep", "play", "care", "treats", "home"];
const names = [
  "Sunny Day Knit",
  "Everyday Walk Harness",
  "Cloud Nap Blanket",
  "Bounce Back Toy",
  "Fresh Coat Brush",
  "Little Reward Bites",
  "Good Bowl",
  "West Delhi Raincoat",
  "Comfy Step-In Harness",
  "Sunday Snooze Bed",
  "Tug & Wag Rope",
  "Gentle Groom Mitt",
  "Training Treat Pouch",
  "Slow Supper Bowl",
  "Cosy Evening Jumper",
  "Neighbourhood Lead",
  "Soft Spot Mat",
  "Crinkle Cloud",
  "Bath-Time Towel",
  "Pocket Reward Jar",
  "Easy-Clean Placemat",
  "The Very Long Named All-Weather Layer for Breezy Morning Walks",
  "Colour Pop Bandana",
  "Hands-Free Walk Belt",
  "Nest & Rest Cushion",
  "Puzzle Pocket Toy",
  "Paw Care Kit",
  "Crunchy Demo Treats",
  "Travel Water Bowl",
  "Noddy Blue Sweater",
  "Reflective City Lead",
  "Calm Corner Blanket",
  "Treat-Seeking Ball",
  "Daily Detangle Comb",
  "Celebration Bites",
  "Raised Dinner Stand",
];

const colours = ["Sky", "Sun", "Pink", "Ink", "Cream"];
const sizes = ["XS", "S", "M", "L", "XL"];

function variantsFor(index: number, base: number): ProductVariant[] {
  const count = index % 4 === 0 ? 1 : index % 3 === 0 ? 5 : 3;
  return Array.from({ length: count }, (_, v) => ({
    id: `v-${index + 1}-${v + 1}`,
    sku: `NP-${String(index + 1).padStart(3, "0")}-${v + 1}`,
    label: count === 1 ? "Standard" : `${sizes[v]} · ${colours[(index + v) % colours.length]}`,
    size: count === 1 ? undefined : sizes[v],
    colour: colours[(index + v) % colours.length],
    stock:
      index === 8 ? 0 : index === 12 && v === 1 ? 0 : index % 10 === 0 ? 2 : 5 + ((index + v) % 9),
    pricePaise: v > 2 ? base + 10000 : undefined,
  }));
}

export const demoProducts: Product[] = names.map((name, index) => {
  const pricePaise = 39900 + (index % 8) * 12500;
  const category = categories[index % categories.length];
  const variants = variantsFor(index, pricePaise);
  return {
    id: `p-${index + 1}`,
    slug: name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    name,
    category,
    pets: index % 4 === 0 ? ["dog", "cat"] : index % 5 === 0 ? ["cat"] : ["dog"],
    description: `A clearly labelled demo ${category} product used to test the complete storefront. Replace this with verified materials, dimensions, care and fit information.`,
    pricePaise,
    compareAtPaise: index % 7 === 0 ? pricePaise + 15000 : undefined,
    status: index === 28 ? "discontinued" : index % 13 === 0 ? "draft" : "active",
    featured: index < 6,
    missingSecondImage: index === 25,
    variants,
    colours: [...new Set(variants.map((variant) => variant.colour).filter(Boolean))] as string[],
    sizes: [...new Set(variants.map((variant) => variant.size).filter(Boolean))] as string[],
    tags: index % 2 ? ["everyday"] : ["demo", "new"],
  };
});

export const activeProducts = demoProducts.filter((product) => product.status === "active");
export const getProduct = (slug: string) =>
  demoProducts.find((product) => product.slug === slug) ?? null;
export const getProductById = (id: string) =>
  demoProducts.find((product) => product.id === id) ?? null;
export const categoryLabel = (category: Category) =>
  ({
    clothing: "Wear",
    walk: "Walk",
    sleep: "Sleep",
    play: "Play",
    care: "Care",
    treats: "Treats",
    home: "Home",
  })[category];
