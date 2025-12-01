import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  title = 'MyStore';

  constructor(public cartService: CartService) {}

  getCartCount(): number {
    const count = this.cartService.getItemCount();
    const cart = this.cartService.getCart();
    console.log('Cart contents:', cart);
    console.log('Cart count:', count);
    return count;
  }
}
