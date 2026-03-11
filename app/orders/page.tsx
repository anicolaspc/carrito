'use client'

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import type { Order } from "@/types/order"

const ORDERS_STORAGE_KEY = "orders-storage"

function readOrders(): Order[] {
  if (typeof window === "undefined") return []
  const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as Order[]) : []
  } catch {
    return []
  }
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    setOrders(readOrders())
  }, [])

  const totalOrders = orders.length
  const totalAmount = useMemo(
    () => orders.reduce((acc, order) => acc + order.total, 0),
    [orders]
  )

  if (orders.length === 0) {
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold">Órdenes</h1>
        <p className="mt-2 text-gray-600">Aún no tienes órdenes creadas.</p>
        <Link
          href="/shop"
          className="inline-block mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
        >
          Ir a productos
        </Link>
      </main>
    )
  }

  return (
    <main className="p-6">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold">Órdenes</h1>
          <p className="mt-1 text-gray-600">
            {totalOrders} orden(es) · Total acumulado: $
            {totalAmount.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
          </p>
        </div>
        <Link href="/shop" className="px-4 py-2 border rounded hover:bg-gray-100">
          Seguir comprando
        </Link>
      </div>

      <ul className="mt-6 space-y-4">
        {orders.map((order) => (
          <li key={order.id} className="border rounded p-4">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="text-sm text-gray-600">ID</p>
                <p className="font-mono">{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Estado</p>
                <p className="font-semibold capitalize">{order.estado}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Fecha</p>
                <p>
                  {new Date(order.createdAt).toLocaleString("es-ES", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="font-bold">
                  ${order.total.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Cliente</p>
                <p className="font-semibold">{order.client.name}</p>
                <p className="text-gray-700">{order.client.email}</p>
                <p className="text-gray-700">{order.client.direction}</p>
                <p className="text-gray-700">{order.client.number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Items</p>
                <ul className="mt-1 space-y-1">
                  {order.items.map((item) => (
                    <li key={item.product.id} className="flex justify-between gap-3">
                      <span className="truncate">
                        {item.product.name} <span className="text-gray-600">x{item.quantity}</span>
                      </span>
                      <span className="tabular-nums">
                        ${item.subtotal.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}

