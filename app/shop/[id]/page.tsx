import { getProductsById } from "@/services/product.service";
import Image from "next/image";
import { AddToCartButton } from "@/components/cart/AddToCartButton";

interface Props {
    params: { id: string }
}

export default function ProductPage({ params }: Props) {

    const product = getProductsById(params.id)

    if (!product) {
        return <p className="p-6">Producto no encontrado</p>
    }

    return (
        <main className="p-6 max-w-3xl">
            <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={400}
            />
            <h1 className="text-2xl font-bold mt-4">
                {product.name}
            </h1>
            <p className="mt-2">
                {product.description}
            </p>
            <p className="mt-4 text-lg font-bold">
                ${product.price.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </p>
            <p className="mt-1 text-sm text-gray-600">
                Stock: {product.stock} · Categoría: {product.category} · Rating: {product.rating}
            </p>
            <AddToCartButton product={product} />
        </main>
    )
}