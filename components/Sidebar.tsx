interface SidebarProps {
  categories: Array<{ label: string; value: string }>;
  selectedCategory: string;
  selectedPrice: string;
  onCategoryChange: (category: string) => void;
  onPriceChange: (priceRange: string) => void;
}

export default function Sidebar({
  categories,
  selectedCategory,
  selectedPrice,
  onCategoryChange,
  onPriceChange,
}: SidebarProps) {
  return (
    <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
          Filters
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-950">
          Refine products
        </h2>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Category
        </h3>

        <div className="space-y-2">
          {categories.map((category) => (
            <label
              key={category.value}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === category.value}
                onChange={() => onCategoryChange(category.value)}
                className="h-4 w-4 border-slate-300 text-slate-950 focus:ring-slate-400"
              />
              <span>{category.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Price range
        </h3>

        <input
          type="range"
          min="0"
          max="1000"
          step="50"
          value={selectedPrice.split("-")[1]}
          onChange={(event) => onPriceChange(`0-${event.target.value}`)}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-slate-950"
        />

        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>$0</span>
          <span>${selectedPrice.split("-")[1]}</span>
        </div>

        <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Drag to cap the maximum price. Current filter: <span className="font-semibold text-slate-900">{selectedPrice}</span>
        </div>
      </div>
    </aside>
  );
}