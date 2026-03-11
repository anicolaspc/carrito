'use client'
import { useCartStore } from "@/stores/cart.store"
import Image from "next/image"
import Link from "next/link"

export default function CartPage() {
    const {
        items,
        totalPrice,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
    } = useCartStore()

    if (items.length === 0) {
        return (
            <main className="p-6">
                <h1 className="text-2xl font-bold">Carrito vacío</h1>
                <p className="mt-2 text-gray-600">Aún no has agregado productos.</p>
                <Link
                    href="/shop"
                    className="inline-block mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
                >
                    Ver productos
                </Link>
            </main>
        )
    }
    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-6">Carrito de compras</h1>
            <ul className="space-y-4">
                {items.map(item => (
                    <li
                        key={item.product.id}
                        className="flex items-center gap-4 border p-4 rounded"
                    >
                        <Image 
                            src={item.product.image}
                            alt={item.product.name}
                            width={80}
                            height={80}
                        />
                        <div className="flex-1">
                            <h3 className="font-semibold">{item.product.name}</h3>
                            <div className="mt-2 flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => decreaseQty(item.product.id)}
                                    className="h-9 w-9 border rounded hover:bg-gray-100"
                                    aria-label="Disminuir cantidad"
                                >
                                    -
                                </button>
                                <span className="min-w-10 text-center tabular-nums">
                                    {item.quantity}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => increaseQty(item.product.id)}
                                    disabled={item.quantity >= item.product.stock}
                                    className="h-9 w-9 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Aumentar cantidad"
                                >
                                    +
                                </button>
                                <span className="ml-2 text-sm text-gray-600">
                                    Stock: {item.product.stock}
                                </span>
                            </div>
                            <p>Subtotal: ${item.subtotal.toLocaleString('es-ES', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <button 
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-red-500 hover:underline"
                        >
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>
            <div className="mt-6 border-t pt-4">
                <p className="text-lg font-bold">
                    Total: ${totalPrice.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                </p>
                <div className="flex gap-4 mt-4">
                    <button
                        onClick={clearCart}
                        className="px-4 py-2 border rounded hover:bg-gray-100"
                    >
                        Vaciar carrito
                    </button>
                    <Link
                        href="/checkout"
                        className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
                    >
                        Pagar ahora
                    </Link>
                </div>
            </div>
        </main>
    )
}