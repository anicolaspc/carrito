import { CartItem } from "@/types/cart";
import { Order } from "@/types/order";
import { validateStock } from "./product.service";

const ORDERS_STORAGE_KEY = "orders-storage";

type ClientData = Order["client"];

const safeRandomId = () => {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const readOrders = (): Order[] => {
    if (typeof window === "undefined") return [];
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    try {
        const parsed = JSON.parse(raw) as unknown;
        if (!Array.isArray(parsed)) return [];
        return parsed as Order[];
    } catch {
        return [];
    }
};

const writeOrders = (orders: Order[]) => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
};

export const createOrder = (items: CartItem[], client: ClientData) => {
    
    const stockValidation = validateStock(items) 

    if (!stockValidation.ok) {
        return {
            ok: false,
            message: stockValidation.message
        }
    }

    const total = items.reduce((acc, item) => acc + item.subtotal, 0)

    const order: Order = {
        id: safeRandomId(),
        items,
        total,
        estado: "pendiente",
        createdAt: new Date().toISOString(),
        client,
    }

    const orders = readOrders()
    writeOrders([order, ...orders])

    return {
        ok: true,
        orderId: order.id,
        order,
    }
}