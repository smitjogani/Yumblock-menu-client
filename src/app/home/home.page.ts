import { Component, OnInit } from '@angular/core';
import { MenuService, MenuItem } from '../services/menu.service';
import { CartService, CartItem } from '../services/cart.service';
import { NavController, ToastController, MenuController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  menuItems: MenuItem[] = [];
  cartItems: CartItem[] = [];
  cartCount = 0;
  cartTotal = 0;

  constructor(
    private menuService: MenuService,
    private cartService: CartService,
    private navCtrl: NavController,
    private toastCtrl: ToastController,
    private menuCtrl: MenuController
  ) { }

  ngOnInit() {
    this.refreshMenu();
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.cartCount = items.reduce((acc, i) => acc + i.quantity, 0);
      this.cartTotal = this.cartService.getTotal();
    });
  }

  ionViewWillEnter() {
    this.refreshMenu();
  }

  removeFromCart(index: number) {
    this.cartService.removeFromCart(index);
  }

  refreshMenu(event?: any) {
    this.menuService.getMenuItems().subscribe({
      next: (items) => {
        this.menuItems = items;
        if (event) event.target.complete();
      },
      error: (e) => {
        console.error(e);
        if (event) event.target.complete();
      }
    });
  }

  addToCart(item: MenuItem) {
    this.cartService.addToCart(item);
    this.showToast(`Added ${item.title} to cart`);
  }

  async showToast(msg: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 1500,
      position: 'bottom',
      cssClass: 'branded-toast',
      icon: 'checkmark-circle-outline'
    });
    toast.present();
  }

  share(item: MenuItem) {
    const text = `Check out this delicious dish: ${item.title} - ${item.description} for ₹${item.price}!`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }

  goToCreate() {
    this.navCtrl.navigateForward('/create-item');
  }
}
