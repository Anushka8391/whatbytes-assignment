"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";

function normalizeCategory(category: string) {
  return category.toLowerCase();
}

function getPriceLimit(priceRange: string) {
  const [, maxPrice] = priceRange.split("-");
  const parsedPrice = Number(maxPrice);

  return Number.isNaN(parsedPrice) ? 1000 : parsedPrice;
}

export default function Home() {
  const cartCount = useCartStore((state) => state.totalItems());
  const addToCart = useCartStore((state) => state.addToCart);

  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("0-1000");

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const category = (searchParams.get("category") ?? "all").toLowerCase();
    const price = searchParams.get("price") ?? "0-1000";
    const search = searchParams.get("search") ?? "";

    setSelectedCategory(category);
    setSelectedPrice(price);
    setSearchValue(search);
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = new Map<string, string>();

    products.forEach((product) => {
      const normalized = normalizeCategory(product.category);
      if (!uniqueCategories.has(normalized)) {
        uniqueCategories.set(normalized, product.category);
      }
    });

    return [
      { label: "All", value: "all" },
      ...Array.from(uniqueCategories.entries()).map(([value, label]) => ({
        label,
        value,
      })),
    ];
  }, []);

  const filteredProducts = useMemo(() => {
    const priceLimit = getPriceLimit(selectedPrice);
    const searchTerm = searchValue.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm);
      const matchesCategory =
        selectedCategory === "all" ||
        normalizeCategory(product.category) === selectedCategory;
      const matchesPrice = product.price >= 0 && product.price <= priceLimit;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchValue, selectedCategory, selectedPrice]);

  const syncQueryParams = (nextParams: {
    category?: string;
    price?: string;
    search?: string;
  }) => {
    const params = new URLSearchParams(window.location.search);

    if (nextParams.category !== undefined) {
      if (nextParams.category === "all") {
        params.delete("category");
      } else {
        params.set("category", nextParams.category);
      }
    }

    if (nextParams.price !== undefined) {
      if (nextParams.price === "0-1000") {
        params.delete("price");
      } else {
        params.set("price", nextParams.price);
      }
    }

    if (nextParams.search !== undefined) {
      if (nextParams.search.trim() === "") {
        params.delete("search");
      } else {
        params.set("search", nextParams.search);
      }
    }

    const queryString = params.toString();
    window.history.replaceState(
      null,
      "",
      queryString ? `?${queryString}` : window.location.pathname,
    );
  };

  const handleCategoryChange = (category: string) => {
    const normalizedCategory = category.toLowerCase();
    setSelectedCategory(normalizedCategory);
    syncQueryParams({ category: normalizedCategory });
  };

  const handlePriceChange = (priceRange: string) => {
    setSelectedPrice(priceRange);
    syncQueryParams({ price: priceRange });
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    syncQueryParams({ search: value });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] text-slate-950">
      <Header
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        cartCount={cartCount}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[290px_minmax(0,1fr)]">
          <Sidebar
            categories={categories}
            selectedCategory={selectedCategory}
            selectedPrice={selectedPrice}
            onCategoryChange={handleCategoryChange}
            onPriceChange={handlePriceChange}
          />

          <section className="min-w-0">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Product listing
                </p>
                <h1 className="mt-2 text-3xl font-semibold text-slate-950 sm:text-4xl">
                  Discover products
                </h1>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
                Showing <span className="font-semibold text-slate-950">{filteredProducts.length}</span> products
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center shadow-sm">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-950">
                    No Products Found
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Try a different search term, category, or price range.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}