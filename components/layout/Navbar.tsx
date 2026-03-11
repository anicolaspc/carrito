'use client'
import Link from "next/link"
import { useCartStore } from "@/stores/cart.store"

export function Navbar() {
    const totalItems = useCartStore(state => state.totalItems)
    return (
        <nav className="flex items-center justify-between px-6 py-4 border-b">
            <Link href='/' className="font-bold text-xl">
                Mi tienda
            </Link>
            <div className="flex items-center gap-6">
                <Link href='/shop'>
                    Productos
                </Link>
                <Link href='/orders'>
                    Órdenes
                </Link>
                <Link href='/cart' className="relative">
                    🛒
                    {totalItems > 0 && (
                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-2">
                            {totalItems}
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    )
}