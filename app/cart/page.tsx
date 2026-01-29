'use client'
import { useCartStore } from "@/stores/cart.store"
import Image from "next/image"
import Link from "next/link"

export default function CartPage() {
    const { items, totalPrice, removeFromCart, clearCart } = useCartStore()

    if (items.length === 0) {
        return (
            <div className="p-6">
                <h1 className="text-xl font-bold">Carrito vacío</h1>
            </div>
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
                            <p>Cantidad: {item.quantity}</p>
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
                    <Link href='/checkout'>
                        Pagar ahora
                    </Link>
                </div>
            </div>
        </main>
    )
}