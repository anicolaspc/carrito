// import products from '@/data/products.json'
import { getProductsStore } from '@/lib/product.store'
import { Product } from '@/types/product'
import { CartItem } from '@/types/cart'

export const getProducts = (): Product[] => {
    return getProductsStore().filter(product => product.active)
}

export const getProductsById = (id: string): Product | undefined => {
    return getProductsStore().find(product => product.id === id)
}

export const validateStock = (items: CartItem[]) => {
    for (const item of items) {
        const product = getProductsById(item.product.id)

        if (!product) {
            return {
                ok: false,
                message: 'producto no encontrado'
            }
        }

        if (item.quantity > product.stock) {
            return {
                ok: false,
                message: `stock insuficiente para el producto ${product.name}`
            }
        }
    }

    return { ok: true }
}