import { beforeEach, describe, expect, it, vi } from "vitest";
import { products } from "../data/products";
import { filterProducts, getPriceLimit } from "../lib/filters";

const data = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => data.get(key) ?? null,
  setItem: (key: string, value: string) => void data.set(key, value),
  removeItem: (key: string) => void data.delete(key),
});

const { useCartStore } = await import("../store/cartStore");

describe("filters", () => {
  const all = { search: "", category: "all", price: "0-1000" };

  it("ignores a malformed price from the URL", () => {
    expect(getPriceLimit("abc")).toBe(1000);
    expect(getPriceLimit("0-")).toBe(1000);
    expect(getPriceLimit("0-150")).toBe(150);
  });

  it("combines search, category and price", () => {
    const result = filterProducts(products, { search: " s", category: "electronics", price: "0-250" });
    expect(result.map((p) => p.title)).toEqual(["Wireless Headphones", "Smart Watch"]);
    expect(filterProducts(products, all)).toHaveLength(products.length);
  });
});

describe("cart", () => {
  beforeEach(() => useCartStore.getState().clearCart());

  it("merges repeat additions and removes at zero quantity", () => {
    const { addToCart, updateQuantity } = useCartStore.getState();
    addToCart(products[0]);
    addToCart(products[0], 2);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().totalItems()).toBe(3);
    updateQuantity(products[0].id, 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
