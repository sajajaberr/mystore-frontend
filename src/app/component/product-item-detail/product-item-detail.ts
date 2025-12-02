import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-item-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-item-detail.html',
  styleUrl: './product-item-detail.css',
})
export class ProductItemDetail implements OnInit {
  product: Product | null = null;
  quantity: number = 1;
  quantities: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('Product detail page loaded for ID:', id);

    this.productService.getProductById(id).subscribe({
      next: (product) => {
        console.log('Product received:', product);
        this.product = product || null;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading product:', error);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  onQuantityChange(newQuantity: number): void {
    this.quantity = newQuantity;
    console.log(`Quantity changed to ${newQuantity}`);
  }

  addToCart(): void {
    if (this.product) {
      const productWithQuantity = { ...this.product, quantity: this.quantity };
      this.cartService.addToCart(productWithQuantity);
      alert(`${this.quantity} ${this.product.name}(s) added to cart!`);
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
