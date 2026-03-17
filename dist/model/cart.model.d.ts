import { Product } from "./product.model";
export interface CartItem {
    product: Product;
    quantity: number;
}
export declare class Cart {
    items: CartItem[];
    constructor(items?: CartItem[]);
    addItem(product: Product, quantity: number): void;
    getTotalItems(): number;
    getFinalPrice(): number;
}
//# sourceMappingURL=cart.model.d.ts.map