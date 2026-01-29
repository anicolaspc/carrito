'use client'
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types/product";
import { CartItem, CartState } from "@/types/cart";

interface CartStore extends CartState {
    addToCart: (product: Product) => void
    removeFromCart: (productId: string) => void
    clearCart: () => void
}

export const useCartStore = create<CartStore>()(
    persist((set, get) => ({
    items: [],
    totalItems: 0,
    totalPrice: 0,

    addToCart: (product) => {
        const items = get().items
        const existing = items.find(
            item => item.product.id === product.id
        )

        let updateItems: CartItem[]

        if (existing) {
            if (existing.quantity >= product.stock) return

            updateItems = items.map(item =>
                item.product.id === product.id
                    ? {
                        ...item,
                        quantity: item.quantity + 1,
                        subtotal: (item.quantity + 1) * item.product.price
                    }
                    : item
            )
        } else {
            updateItems = [
                ...items,
                {
                    product,
                    quantity: 1,
                    subtotal: product.price
                }]
        }

        set({
            items: updateItems,
            totalItems: updateItems.reduce(
                (acc, item) => acc + item.quantity, 0
            ),
            totalPrice: updateItems.reduce(
                (acc, item) => acc + item.subtotal, 0
            ),
        })
    },

    removeFromCart: (productId) => {
        const updateItems = get().items.filter(
            item => item.product.id !== productId
        )

        set({
            items: updateItems,
            totalItems: updateItems.reduce(
                (acc, item) => acc + item.quantity, 0
            ),
            totalPrice: updateItems.reduce(
                (acc, item) => acc + item.subtotal, 0
            ),
        })
    },

    clearCart: () => set({
        items: [],
        totalItems: 0,
        totalPrice: 0,
    })
}),
{
    name: 'cart-storage',
}
))