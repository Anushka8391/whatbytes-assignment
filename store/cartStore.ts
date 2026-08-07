"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "@/types/product";

type CartItem = Product & {
	quantity: number;
};

interface CartState {
	items: CartItem[];
	addToCart: (product: Product, quantity?: number) => void;
	removeFromCart: (productId: number) => void;
	updateQuantity: (productId: number, quantity: number) => void;
	clearCart: () => void;
	totalItems: () => number;
}

export const useCartStore = create<CartState>()(
	persist(
		(set, get) => ({
			items: [],
			addToCart: (product, quantity = 1) =>
				set((state) => {
					const existingItem = state.items.find((item) => item.id === product.id);

					if (existingItem) {
						return {
							items: state.items.map((item) =>
								item.id === product.id
									? { ...item, quantity: item.quantity + quantity }
									: item,
							),
						};
					}

					return {
						items: [...state.items, { ...product, quantity }],
					};
				}),
			removeFromCart: (productId) =>
				set((state) => ({
					items: state.items.filter((item) => item.id !== productId),
				})),
			updateQuantity: (productId, quantity) =>
				set((state) => ({
					items:
						quantity <= 0
							? state.items.filter((item) => item.id !== productId)
							: state.items.map((item) =>
								item.id === productId ? { ...item, quantity } : item,
							),
				})),
			clearCart: () => set({ items: [] }),
			totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
		}),
		{
			name: "whatbytes-cart",
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => ({ items: state.items }),
		},
	),
);
