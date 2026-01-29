'use client'
import { Product } from "@/types/product"
import { useCartStore } from "@/stores/cart.store"

interface Props {
    product: Product
}

export function AddToCartButton({ product }: Props) {
    
    const addToCart = useCartStore(state => state.addToCart)

    return (
        <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="mt-3 w-full bg-black text-white py-2 rounded hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            Agregar al carrito
        </button>
    )
}