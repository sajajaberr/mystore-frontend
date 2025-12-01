import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { CartService } from './services/cart.service';
import { ProductService } from './services/product.service';

import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, HttpClientModule, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor(public cartService: CartService, private productService: ProductService) {}

  ngOnInit() {
    // Test if products can be loaded
    this.productService.getProducts().subscribe({
      next: (products) => console.log('Test: Products loaded in AppComponent:', products),
      error: (error) => console.error('Test: Error loading products:', error),
    });
  }
}
