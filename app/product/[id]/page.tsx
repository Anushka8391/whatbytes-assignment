"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, Minus, Plus, Star, ShoppingCart } from "lucide-react";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const addToCart = useCartStore((state) => state.addToCart);
  const [quantity, setQuantity] = useState(1);

  const product = useMemo(
    () => products.find((item) => item.id === Number(params.id)),
    [params.id],
  );

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] px-4 text-slate-950">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-semibold">Product not found</h1>
          <p className="mt-2 text-sm text-slate-500">
            The product id in the URL does not match any available item.
          </p>
          <button
            type="button"
            onClick={() => router.back()}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            <ArrowLeft size={16} />
            Go back
          </button>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] px-4 py-6 text-slate-950 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <section className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="overflow-hidden rounded-2xl bg-slate-50">
              <img
                src={product.image}
                alt={product.title}
                className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[620px]"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-700">
                <Star size={14} className="fill-current" />
                {product.rating}/5
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {product.title}
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              {product.description}
            </p>

            <div className="mt-6 flex items-end justify-between gap-4 rounded-3xl bg-slate-950 p-5 text-white">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                  Price
                </p>
                <p className="mt-2 text-4xl font-semibold">${product.price}</p>
              </div>

              <p className="text-sm text-slate-300">Free shipping on this item</p>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Quantity
              </p>

              <div className="mt-3 inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50 p-1 shadow-sm">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 transition hover:bg-white hover:text-slate-950"
                >
                  <Minus size={16} />
                </button>

                <div className="min-w-16 px-4 text-center text-base font-semibold text-slate-950">
                  {quantity}
                </div>

                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 transition hover:bg-white hover:text-slate-950"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                <ShoppingCart size={16} />
                Add {quantity} to Cart
              </button>

              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}