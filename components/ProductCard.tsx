"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/product/${product.id}`} className="block overflow-hidden rounded-2xl bg-slate-50">
        <img
          src={product.image}
          alt={product.title}
          className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              {product.category}
            </p>
            <Link href={`/product/${product.id}`} className="mt-2 block text-lg font-semibold text-slate-950 hover:underline">
              {product.title}
            </Link>
          </div>

          <div className="rounded-2xl bg-slate-950 px-3 py-2 text-sm font-semibold text-white">
            ${product.price}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            Rating {product.rating}/5
          </p>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            <Plus size={16} />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}