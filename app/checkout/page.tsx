'use client'

import { useCartStore } from '@/stores/cart.store'
import { createOrder } from '@/services/order.service'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {

    const router = useRouter()
    const { items, totalPrice, clearCart } = useCartStore()
    const [error, setError] = useState<string | undefined>(undefined)
    const [success, setSuccess] = useState(false)

    if (items.length === 0) {
        return <p className='p-6'>El carrito esta vacío</p>
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        const result = createOrder(items)

        if (!result.ok) {
            setError(result.message)
            return
        }
        
        clearCart()
        router.push('/shop')
        
    }

    if (success) {
        return (
            <div className='p-6'>
                <h1 className='text-2xl font-bold'>
                    Orden creada con éxito
                </h1>
            </div>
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
                />
                <input
                    required
                    type="email"
                    placeholder='Correo electrónico'
                    className='w-full border p-2'
                />
                <input
                    required
                    type="text"
                    placeholder='Dirección de envio'
                    className='w-full border p-2'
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