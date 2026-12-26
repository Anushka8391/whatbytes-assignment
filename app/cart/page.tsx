"use client";

import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useHydrated } from "@/lib/useHydrated";

export default function CartPage() {
	const storedItems = useCartStore((state) => state.items);
	// The server has no localStorage, so the first render must show an empty cart.
	const items = useHydrated() ? storedItems : [];
	const removeFromCart = useCartStore((state) => state.removeFromCart);
	const updateQuantity = useCartStore((state) => state.updateQuantity);
	const clearCart = useCartStore((state) => state.clearCart);

	const totalPrice = items.reduce(
		(sum, item) => sum + item.price * item.quantity,
		0,
	);
	const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

	if (items.length === 0) {
		return (
			<main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] px-4 py-6 text-slate-950 sm:px-6 lg:px-8 lg:py-10">
				<div className="mx-auto max-w-7xl">
					<Link
						href="/"
						className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
					>
						<ArrowLeft size={16} />
						Back to shopping
					</Link>

					<section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
						<div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
							<div>
								<p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
									Your cart
								</p>
								<h1 className="mt-2 text-3xl font-semibold text-slate-950">
									Cart items
								</h1>
							</div>
							<div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
								0 items
							</div>
						</div>

						<div className="mt-6 flex min-h-[320px] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 text-center">
							<div>
								<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
									<ShoppingBag size={28} />
								</div>
								<h2 className="mt-4 text-2xl font-semibold text-slate-950">
									Your cart is empty
								</h2>
								<p className="mt-2 text-sm text-slate-500">
									Browse products and add items to see them here.
								</p>
							</div>
						</div>
					</section>
				</div>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] px-4 py-6 text-slate-950 sm:px-6 lg:px-8 lg:py-10">
			<div className="mx-auto max-w-7xl">
				<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<Link
						href="/"
						className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
					>
						<ArrowLeft size={16} />
						Back to shopping
					</Link>

					{items.length > 0 ? (
						<button
							type="button"
							onClick={clearCart}
							className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
						>
							Clear cart
						</button>
					) : null}
				</div>

				<div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
					<section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
						<div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
							<div>
								<p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
									Your cart
								</p>
								<h1 className="mt-2 text-3xl font-semibold text-slate-950">
									Cart items
								</h1>
							</div>
							<div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
								{items.length} item{items.length === 1 ? "" : "s"}
							</div>
						</div>

						<div className="mt-6 space-y-4">
							{items.map((item) => (
								<article
									key={item.id}
									className="flex flex-col gap-4 rounded-3xl border border-slate-200 p-4 sm:flex-row sm:items-center"
								>
									<img
										src={item.image}
										alt={item.title}
										className="h-28 w-full rounded-2xl object-cover sm:h-24 sm:w-24"
									/>

									<div className="min-w-0 flex-1">
										<div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
											<div>
												<p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
													{item.category}
												</p>
												<h2 className="mt-2 text-lg font-semibold text-slate-950">
													{item.title}
												</h2>
												<p className="mt-1 text-sm text-slate-500">
													${item.price} each
												</p>
											</div>

											<button
												type="button"
												onClick={() => removeFromCart(item.id)}
												className="inline-flex items-center gap-2 self-start rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
											>
												<Trash2 size={16} />
												Remove
											</button>
										</div>

										<div className="mt-4 flex items-center justify-between gap-4">
											<div className="inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50 p-1">
												<button
													type="button"
													aria-label="Decrease quantity"
													onClick={() => updateQuantity(item.id, item.quantity - 1)}
													className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-white hover:text-slate-950"
												>
													<Minus size={16} />
												</button>

												<div className="min-w-12 px-3 text-center text-sm font-semibold text-slate-950">
													{item.quantity}
												</div>

												<button
													type="button"
													aria-label="Increase quantity"
													onClick={() => updateQuantity(item.id, item.quantity + 1)}
													className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-white hover:text-slate-950"
												>
													<Plus size={16} />
												</button>
											</div>

											<p className="text-right text-sm font-semibold text-slate-950">
												${item.price * item.quantity}
											</p>
										</div>
										</div>
									</article>
							))}
						</div>
					</section>

					<aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:sticky lg:top-24">
						<p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
							Summary
						</p>
						<h2 className="mt-2 text-2xl font-semibold text-slate-950">
							Order total
						</h2>

						<div className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-5">
							<div className="flex items-center justify-between text-sm text-slate-600">
								<span>Items</span>
								<span>{items.length}</span>
							</div>
							<div className="flex items-center justify-between text-sm text-slate-600">
								<span>Quantity</span>
								<span>{totalQuantity}</span>
							</div>
							<div className="flex items-center justify-between border-t border-slate-200 pt-4 text-base font-semibold text-slate-950">
								<span>Total price</span>
								<span>${totalPrice}</span>
							</div>
						</div>

						<Link
							href="/"
							className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-4 text-sm font-medium text-white transition hover:bg-slate-800"
						>
							Continue shopping
						</Link>
					</aside>
				</div>
			</div>
		</main>
	);
}