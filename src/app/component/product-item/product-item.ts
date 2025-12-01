import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-item.html',
  styleUrls: ['./product-item.css'],
})
export class ProductItem {
  @Input() product!: Product;
  quantity: number = 1;
  quantities: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  constructor(private cartService: CartService) {}
  addToCart(): void {
    const productToAdd = { ...this.product, quantity: this.quantity };
    this.cartService.addToCart(productToAdd);
    alert(`${this.quantity} ${this.product.name}(s) added to cart!`);
    this.quantity = 1; // Reset quantity after adding to cart
  }
}
