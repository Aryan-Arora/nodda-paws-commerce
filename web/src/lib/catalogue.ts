import type { Category, Product, ProductVariant } from "./types.ts";

export const categories: { slug: Category; label: string }[] = [
  { slug: "clothing", label: "Wear" },
  { slug: "walk", label: "Walk" },
  { slug: "sleep", label: "Sleep" },
  { slug: "play", label: "Play" },
  { slug: "care", label: "Care" },
  { slug: "treats", label: "Treats" },
  { slug: "home", label: "Home" },
];
export const categoryLabel = (slug: Category) =>
  categories.find((category) => category.slug === slug)!.label;

/** The one collection with a public source (DESIGN.md section 2). Its products here are demo. */
export const WINTER = "winter-collection-26";
export const collections = [
  { slug: WINTER, label: "Winter Collection ’26", intro: "Sweaters and blankets for cooler days." },
  ...categories.map((category) => ({
    slug: category.slug as string,
    label: category.label,
    intro: `${category.label} essentials for everyday pet life.`,
  })),
];
export const inCollection = (product: Product, slug: string) =>
  slug === WINTER ? product.tags.includes("winter") : product.category === slug;

const items: [string, Category][] = [
  ["Sunny Day Knit", "clothing"],
  ["Everyday Walk Harness", "walk"],
  ["Cloud Nap Blanket", "sleep"],
  ["Bounce Back Toy", "play"],
  ["Fresh Coat Brush", "care"],
  ["Little Reward Bites", "treats"],
  ["Good Bowl", "home"],
  ["West Delhi Raincoat", "clothing"],
  ["Comfy Step-In Harness", "walk"],
  ["Sunday Snooze Bed", "sleep"],
  ["Tug & Wag Rope", "play"],
  ["Gentle Groom Mitt", "care"],
  ["Training Treat Pouch", "walk"],
  ["Slow Supper Bowl", "home"],
  ["Cosy Evening Jumper", "clothing"],
  ["Neighbourhood Lead", "walk"],
  ["Soft Spot Mat", "sleep"],
  ["Crinkle Cloud", "play"],
  ["Bath-Time Towel", "care"],
  ["Pocket Reward Jar", "treats"],
  ["Easy-Clean Placemat", "home"],
  ["The Very Long Named All-Weather Layer for Breezy Morning Walks", "clothing"],
  ["Colour Pop Bandana", "clothing"],
  ["Hands-Free Walk Belt", "walk"],
  ["Nest & Rest Cushion", "sleep"],
  ["Puzzle Pocket Toy", "play"],
  ["Paw Care Kit", "care"],
  ["Crunchy Training Treats", "treats"],
  ["Travel Water Bowl", "home"],
  ["Noddy Blue Sweater", "clothing"],
  ["Reflective City Lead", "walk"],
  ["Calm Corner Blanket", "sleep"],
  ["Treat-Seeking Ball", "play"],
  ["Daily Detangle Comb", "care"],
  ["Celebration Bites", "treats"],
  ["Raised Dinner Stand", "home"],
];

export const colours = ["Sky", "Sun", "Pink", "Ink", "Cream"];
const clothingSizes = ["XS", "S", "M", "L", "XL"];
const bedSizes = ["S", "M", "L"];

// Seeded edge cases, by position in the list above.
const SINGLE = new Set([5, 6, 12, 19, 26, 27, 34, 35]);
const SOLD_OUT = 8;
const UNAVAILABLE_VARIANT = 14;
const LOW_STOCK = new Set([0, 10, 29]);
const DRAFT = new Set([26, 33]);
const DISCONTINUED = 28;

function variantsFor(index: number, category: Category, base: number): ProductVariant[] {
  const sized = category === "clothing" || category === "walk" || category === "sleep";
  const sizes = category === "sleep" ? bedSizes : clothingSizes;
  const single = SINGLE.has(index) || (category === "treats" && index !== 5);
  const count = single || index === 0 ? 1 : category === "clothing" && index % 2 === 0 ? 5 : 3;
  return Array.from({ length: count }, (_, v) => {
    const colour = single || category === "treats" ? undefined : colours[(index + v) % 5];
    const size = sized && !single && count > 1 ? sizes[v] : undefined;
    const stock =
      index === SOLD_OUT || (index === UNAVAILABLE_VARIANT && v === 1)
        ? 0
        : LOW_STOCK.has(index)
          ? 2
          : 5 + ((index + v) % 9);
    return {
      id: `v-${index + 1}-${v + 1}`,
      sku: `NP-${String(index + 1).padStart(3, "0")}-${v + 1}`,
      label: count === 1 ? "Standard" : [size, colour].filter(Boolean).join(" · "),
      size,
      colour,
      stock,
      pricePaise: v > 2 ? base + 10000 : undefined,
    };
  });
}

export const seedProducts: Product[] = items.map(([name, category], index) => {
  const pricePaise = 39900 + (index % 8) * 12500;
  return {
    id: `p-${index + 1}`,
    slug: name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    name,
    category,
    pets: index % 4 === 0 ? ["dog", "cat"] : index % 5 === 0 ? ["cat"] : ["dog"],
    description: `A demo ${categoryLabel(category).toLowerCase()} product. Materials, measurements and care notes appear here once the real item is added.`,
    pricePaise,
    compareAtPaise: index % 7 === 0 ? pricePaise + 15000 : undefined,
    status: index === DISCONTINUED ? "discontinued" : DRAFT.has(index) ? "draft" : "active",
    featured: index < 8,
    missingSecondImage: index === 25,
    variants: variantsFor(index, category, pricePaise),
    tags: /Knit|Blanket|Jumper|Sweater/.test(name) ? ["winter"] : [],
  };
});
