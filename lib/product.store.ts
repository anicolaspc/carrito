import products from '@/data/products.json'
import { Product } from '@/types/product'

let product: Product[] = [...products]

export const getProductsStore = () => product

export const getProductsByIdStore = (id: string) => 
    product.find(p => p.id === id)

export const updateStock = (id: string, quantity: number) => {
    const product = getProductsByIdStore(id)

    if (!product) return false

    if (product.stock < quantity) return false

    product.stock -= quantity
    return true
}
