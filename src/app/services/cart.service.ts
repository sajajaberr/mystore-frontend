import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cart: Product[] = [];

  addToCart(product: Product): void {
    const existingProduct = this.cart.find((p) => p.id === product.id);
    if (existingProduct && existingProduct.quantity) {
      existingProduct.quantity += product.quantity || 1;
    } else {
      this.cart.push({ ...product });
    }
  }

  getCart(): Product[] {
    return this.cart;
  }

  updateQuantity(productId: number, quantity: number): void {
    const product = this.cart.find((p) => p.id === productId);
    if (product) {
      product.quantity = quantity;
    }
  }

  removeFromCart(productId: number): void {
    this.cart = this.cart.filter((p) => p.id !== productId);
  }

  clearCart(): void {
    this.cart = [];
  }

  getTotalPrice(): number {
    return this.cart.reduce((total, product) => {
      return total + product.price * (product.quantity || 1);
    }, 0);
  }

  getItemCount(): number {
    return this.cart.reduce((count, product) => {
      return count + (Number(product.quantity) || 1);
    }, 0);
  }
}
