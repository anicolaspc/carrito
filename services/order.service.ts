import { CartItem } from "@/types/cart";
import { validateStock } from "./product.service";

export const createOrder = (items: CartItem[]) => {
    
    const stockValidation = validateStock(items) 

    if (!stockValidation.ok) {
        return {
            ok: false,
            message: stockValidation.message
        }
    }

    return {
        ok: true,
        // orderId: crypto.randomUUID()
    }
}