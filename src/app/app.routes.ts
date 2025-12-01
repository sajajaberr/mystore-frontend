import { Routes } from '@angular/router';
import { ProductList } from './component/product-list/product-list';
import { ProductItemDetail } from './component/product-item-detail/product-item-detail';
import { Cart } from './component/cart/cart';
import { Checkout } from './component/checkout/checkout';
import { Confirmation } from './component/confirmation/confirmation';

export const routes: Routes = [
  { path: '', component: ProductList, title: 'MyStore - Products' },
  { path: 'products/:id', component: ProductItemDetail, title: 'Product Details' },
  { path: 'cart', component: Cart, title: 'Shopping Cart' },
  { path: 'checkout', component: Checkout, title: 'Checkout' },
  { path: 'confirmation', component: Confirmation, title: 'Order Confirmation' },
  { path: '**', redirectTo: '' },
];
