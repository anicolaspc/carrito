import { Product } from "./product";

export interface CartItem {
    product: Product;
    quantity: number;
    subtotal: number;
}

export interface CartState {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
}