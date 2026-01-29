import Image from 'next/image'
import { Product } from '@/types/product'
import { AddToCartButton } from '../cart/AddToCartButton'
import Link from 'next/link'

interface Props {
    product: Product
}

export function ProductCard({ product }: Props) {
    return (
        <div className='border rounded-lg p-4 shadow-sm'>
            <Link href={`/shop/${product.id}`} className='hover:cursor-default hover:underline'>
                <div className="relative w-full aspect-square overflow-hidden">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className='object-contain hover:scale-110 transition-transform duration-350'
                    />
                </div>
                <h3 className='mt-2 font-semibold'>{product.name}</h3>
                <p className='text-sm text-gray-600'>{product.description}</p>
                <p>$ {product.price.toLocaleString('es-ES', { minimumFractionDigits: 2 })}</p>
                <p>Disponibilidad: {product.stock}</p>
            </Link>
                <AddToCartButton product={product} />
        </div>
    )
}