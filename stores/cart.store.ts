'use client'
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types/product";
import { CartItem, CartState } from "@/types/cart";

interface CartStore extends CartState {
    addToCart: (product: Product) => void
    increaseQty: (productId: string) => void
    decreaseQty: (productId: string) => void
    setQty: (productId: string, quantity: number) => void
    removeFromCart: (productId: string) => void
    clearCart: () => void
}

export const useCartStore = create<CartStore>()(
    persist((set, get) => {
    const recalc = (items: CartItem[]) => ({
        items,
        totalItems: items.reduce((acc, item) => acc + item.quantity, 0),
        totalPrice: items.reduce((acc, item) => acc + item.subtotal, 0),
    })

    const clampQty = (qty: number, stock: number) => {
        if (!Number.isFinite(qty)) return 0
        return Math.max(0, Math.min(stock, Math.floor(qty)))
    }

    return ({
    items: [],
    totalItems: 0,
    totalPrice: 0,

    addToCart: (product) => {
        const items = get().items
        const existing = items.find(item => item.product.id === product.id)

        if (!existing) {
            if (product.stock <= 0) return
            const nextItems = [
                ...items,
                { product, quantity: 1, subtotal: product.price },
            ]
            set(recalc(nextItems))
            return
        }

        get().setQty(product.id, existing.quantity + 1)
    },

    setQty: (productId, quantity) => {
        const items = get().items
        const existing = items.find(item => item.product.id === productId)
        if (!existing) return

        const nextQty = clampQty(quantity, existing.product.stock)

        const nextItems =
            nextQty === 0
                ? items.filter(item => item.product.id !== productId)
                : items.map(item =>
                    item.product.id === productId
                        ? {
                            ...item,
                            quantity: nextQty,
                            subtotal: nextQty * item.product.price,
                        }
                        : item
                )

        set(recalc(nextItems))
    },

    increaseQty: (productId) => {
        const existing = get().items.find(item => item.product.id === productId)
        if (!existing) return
        get().setQty(productId, existing.quantity + 1)
    },

    decreaseQty: (productId) => {
        const existing = get().items.find(item => item.product.id === productId)
        if (!existing) return
        get().setQty(productId, existing.quantity - 1)
    },

    removeFromCart: (productId) => {
        const nextItems = get().items.filter(item => item.product.id !== productId)
        set(recalc(nextItems))
    },

    clearCart: () => set(recalc([])),
})
},
{
    name: 'cart-storage',
}
))