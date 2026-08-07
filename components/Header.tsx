"use client";

import { useEffect, useState } from "react";
import { Search, ShoppingCart, User } from "lucide-react";

interface HeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
}

export default function Header({
  searchValue,
  onSearchChange,
  cartCount,
}: HeaderProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white shadow-lg shadow-slate-950/20">
            W
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              WhatBytes
            </p>
            <h1 className="text-lg font-semibold text-slate-950">
              Marketplace
            </h1>
          </div>
        </div>

        <div className="flex flex-1 justify-center">
          <label className="flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm transition focus-within:border-slate-400 focus-within:bg-white">
            <Search size={18} className="shrink-0 text-slate-500" />
            <input
              type="text"
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search products by title"
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </label>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50">
            <ShoppingCart size={18} />
            <span>Cart</span>
            {mounted && cartCount > 0 ? (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-950 px-2 text-xs font-semibold text-white">
                {cartCount}
              </span>
            ) : null}
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 shadow-sm">
            <User size={18} />
          </div>
        </div>

      </div>
    </header>
  );
}