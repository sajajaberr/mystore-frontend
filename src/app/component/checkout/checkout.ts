import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  checkoutForm!: FormGroup;
  cartItems: Product[] = [];
  total: number = 0;
  submitted = false;

  constructor(private fb: FormBuilder, private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCart();
    this.total = this.cartService.getTotalPrice();

    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      this.router.navigate(['/']);
      return;
    }
    this.checkoutForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      address: ['', [Validators.required, Validators.minLength(6)]],
      creditCard: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  get f() {
    return this.checkoutForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.checkoutForm.invalid) {
      return;
    }

    // Store form data and total for confirmation page
    const orderData = {
      ...this.checkoutForm.value,
      total: this.total,
      itemCount: this.cartService.getItemCount(),
    };

    // Clear the cart
    this.cartService.clearCart();

    // Navigate to confirmation with state
    this.router.navigate(['/confirmation'], { state: { orderData } });
  }
}
