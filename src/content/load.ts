// Detail content is split per item and loaded on demand, so the server never
// holds the whole catalogue in memory for a single page view.
import type { Category, Product, Technology } from "./types";

const technologies = import.meta.glob<Technology>("./technologies/*.json", { import: "default" });
const categories = import.meta.glob<Category>("./categories/*.json", { import: "default" });
const products = import.meta.glob<Product>("./products/*/*.json", { import: "default" });

const SAFE = /^[a-z0-9-]+$/;

export async function loadTechnology(slug: string): Promise<Technology | null> {
  if (!SAFE.test(slug)) return null;
  const load = technologies[`./technologies/${slug}.json`];
  return load ? await load() : null;
}

export async function loadCategory(slug: string): Promise<Category | null> {
  if (!SAFE.test(slug)) return null;
  const load = categories[`./categories/${slug}.json`];
  return load ? await load() : null;
}

export async function loadProduct(category: string, slug: string): Promise<Product | null> {
  if (!SAFE.test(category) || !SAFE.test(slug)) return null;
  const load = products[`./products/${category}/${slug}.json`];
  return load ? await load() : null;
}

export const productPaths = Object.keys(products).map((key) =>
  key.replace("./products/", "/private-label/").replace(".json", ""),
);