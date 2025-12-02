import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ProductItem } from '../product-item/product-item';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products: Product[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private productService: ProductService, private cdr: ChangeDetectorRef) {
    console.log('ProductListComponent constructor called');
  }

  ngOnInit(): void {
    console.log('ProductListComponent ngOnInit called');
    this.loadProducts();
  }

  loadProducts(): void {
    console.log('loadProducts method called, loading is:', this.loading);

    this.productService.getProducts().subscribe({
      next: (data) => {
        console.log('SUCCESS: Products received:', data);
        console.log('Number of products:', data.length);
        this.products = data;
        this.loading = false;
        console.log('Loading set to false');
        console.log('this.products now contains:', this.products);

        // Manually trigger change detection
        this.cdr.detectChanges();
        console.log('Change detection triggered');
      },
      error: (error) => {
        console.error('ERROR: Failed to load products:', error);
        this.error = 'Failed to load products';
        this.loading = false;
        this.cdr.detectChanges();
      },
      complete: () => {
        console.log('Observable completed');
      },
    });
  }
  onProductAdded(event: { product: Product; quantity: number }): void {
    console.log(
      `Product added from child component: ${event.product.name}, Quantity: ${event.quantity}`
    );
  }
}
