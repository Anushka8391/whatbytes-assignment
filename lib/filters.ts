import type { Product } from "@/types/product";

export const MAX_PRICE = 1000;

/** Reads the upper bound from a "0-500" style value; anything invalid means no cap. */
export function getPriceLimit(priceRange: string) {
  const match = /^\d+-(\d+)$/.exec(priceRange);
  return match ? Math.min(Number(match[1]), MAX_PRICE) : MAX_PRICE;
}

export function filterProducts(
  products: Product[],
  { search, category, price }: { search: string; category: string; price: string },
) {
  const priceLimit = getPriceLimit(price);
  const searchTerm = search.trim().toLowerCase();

  return products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm) &&
      (category === "all" || product.category.toLowerCase() === category) &&
      product.price <= priceLimit,
  );
}
