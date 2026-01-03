import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MenuItem } from './menu.service';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems = new BehaviorSubject<MenuItem[]>([]);
    cart$ = this.cartItems.asObservable();

    constructor() { }

    addToCart(item: MenuItem) {
        const currentItems = this.cartItems.getValue();
        this.cartItems.next([...currentItems, item]);
    }

    getCartItems() {
        return this.cartItems.getValue();
    }

    clearCart() {
        this.cartItems.next([]);
    }

    getTotal() {
        return this.cartItems.getValue().reduce((acc, item) => acc + item.price, 0);
    }
}
