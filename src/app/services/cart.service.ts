import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MenuItem } from './menu.service';

export interface CartItem extends MenuItem {
    quantity: number;
}

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems = new BehaviorSubject<CartItem[]>([]);
    cart$ = this.cartItems.asObservable();

    constructor() { }

    addToCart(item: MenuItem) {
        const currentItems = this.cartItems.getValue();
        const existingItem = currentItems.find(i => i._id === item._id || (i.title === item.title && i.description === item.description));

        if (existingItem) {
            existingItem.quantity += 1;
            this.cartItems.next([...currentItems]);
        } else {
            const newItem: CartItem = { ...item, quantity: 1 };
            this.cartItems.next([...currentItems, newItem]);
        }
    }

    removeFromCart(index: number) {
        const currentItems = this.cartItems.getValue();
        currentItems.splice(index, 1);
        this.cartItems.next([...currentItems]);
    }

    getCartItems() {
        return this.cartItems.getValue();
    }

    clearCart() {
        this.cartItems.next([]);
    }

    getTotal() {
        return this.cartItems.getValue().reduce((acc, item) => acc + (item.price * item.quantity), 0);
    }
}
