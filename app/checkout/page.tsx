'use client'

import { useCartStore } from '@/stores/cart.store'
import { createOrder } from '@/services/order.service'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CheckoutPage() {

    const router = useRouter()
    const { items, totalPrice, clearCart } = useCartStore()
    const [error, setError] = useState<string | undefined>(undefined)
    const [success, setSuccess] = useState(false)
    const [orderId, setOrderId] = useState<string | undefined>(undefined)
    const [client, setClient] = useState({
        name: '',
        email: '',
        direction: '',
        number: '',
    })

    if (items.length === 0) {
        return (
            <main className="p-6">
                <h1 className="text-2xl font-bold">El carrito está vacío</h1>
                <p className="mt-2 text-gray-600">Agrega productos antes de pagar.</p>
                <Link
                    href="/shop"
                    className="inline-block mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
                >
                    Volver a productos
                </Link>
            </main>
        )
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setError(undefined)
        
        const result = createOrder(items, client)

        if (!result.ok) {
            setError(result.message)
            return
        }
        
        clearCart()
        setOrderId(result.orderId)
        setSuccess(true)
        
    }

    if (success) {
        return (
            <main className='p-6'>
                <h1 className='text-2xl font-bold'>
                    Orden creada con éxito
                </h1>
                {orderId && (
                    <p className="mt-2 text-gray-600">
                        ID de orden: <span className="font-mono">{orderId}</span>
                    </p>
                )}
                <div className="mt-6 flex gap-3">
                    <Link
                        href="/orders"
                        className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
                    >
                        Ver órdenes
                    </Link>
                    <button
                        type="button"
                        onClick={() => router.push('/shop')}
                        className="px-4 py-2 border rounded hover:bg-gray-100"
                    >
                        Seguir comprando
                    </button>
                </div>
            </main>
        )
    }

    return (
        <main className='p-6 max-w-xl'>
            <h1 className='text-2xl font-bold mb-4'>
                Verificar compra
            </h1>

            {error && (
                <p className='mb-4 text-red-500'>
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className='space-y-4'>
                <input
                    required
                    type="text"
                    placeholder='Nombre'
                    className='w-full border p-2'
                    value={client.name}
                    onChange={(e) => setClient({ ...client, name: e.target.value })}
                />
                <input
                    required
                    type="email"
                    placeholder='Correo electrónico'
                    className='w-full border p-2'
                    value={client.email}
                    onChange={(e) => setClient({ ...client, email: e.target.value })}
                />
                <input
                    required
                    type="text"
                    placeholder='Dirección de envio'
                    className='w-full border p-2'
                    value={client.direction}
                    onChange={(e) => setClient({ ...client, direction: e.target.value })}
                />
                <input
                    required
                    type="tel"
                    placeholder='Teléfono'
                    className='w-full border p-2'
                    value={client.number}
                    onChange={(e) => setClient({ ...client, number: e.target.value })}
                />
                <p className='font-bold'>
                    Total: ${totalPrice.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                </p>
                <button className='bg-black text-white px-4 py-2 rounded'>
                    Confirmar compra
                </button>
            </form>
        </main>
    )
}