import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private dataUrl = 'assets/data.json';

  constructor(private http: HttpClient) {
    console.log('ProductService constructor called');
  }

  getProducts(): Observable<Product[]> {
    console.log('getProducts called, fetching from:', this.dataUrl);
    return this.http.get<Product[]>(this.dataUrl);
  }

  getProductById(id: number): Observable<Product | undefined> {
    console.log('getProductById called with id:', id);
    return this.http.get<Product[]>(this.dataUrl).pipe(
      map((products) => {
        const product = products.find((p) => p.id === id);
        console.log('Found product:', product);
        return product;
      })
    );
  }
}
