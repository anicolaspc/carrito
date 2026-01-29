import { getProducts } from "@/services/product.service";
import { ProductCard } from "@/components/product/ProductCard";

export default async function ShopPage() {
    
    const products = getProducts()
    
    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-6">Productos</h1>
            <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </section>
        </main>
    )
}