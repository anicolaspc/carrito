import { CartItem } from "./cart";

export interface Order {
    id: string;
    items: CartItem[];
    total: number;
    estado: 'pendiente' | 'pagado' | 'cancelado';
    createdIn: string;

    client: {
        name: string;
        direction: string;
        email: string;
        number: string;
    }
}