import { CartItem } from "@/types/cart";
import { validateStock } from "./product.service";
import { updateStock } from "@/lib/product.store";

export const createOrder = (items: CartItem[]) => {
    
    const stockValidation = validateStock(items) 

    if (!stockValidation.ok) {
        return {
            ok: false,
            message: stockValidation.message
        }
    }

    for (const item of items) {
        updateStock(item.product.id, item.quantity)
    }

    return {
        ok: true,
        // orderId: crypto.randomUUID()
    }
}