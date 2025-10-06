import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Product {
  name: string;
  quantity: number;
  locationBin: string;
  receivedBy: string;
  dateReceived: string;
  dispatched?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      name: 'Widget A',
      quantity: 100,
      locationBin: 'A1',
      receivedBy: 'John Doe',
      dateReceived: '2025-06-15',
      dispatched: false
    },
    {
      name: 'Widget B',
      quantity: 50,
      locationBin: 'B2',
      receivedBy: 'Jane Smith',
      dateReceived: '2025-06-14',
      dispatched: false
    }
  ];

  saveProduct(product: any): Observable<any> {
    // Replace with real HTTP call
    console.log('Product saved:', product);
    return of(product);
  }

  getProducts(): Observable<Product[]> {
    // Replace with real HTTP call
    return of(this.products);
  }

  dispatchProducts(productIds: string[]): Observable<any> {
    this.products = this.products.map(product => {
      if (productIds.includes(product.name)) {
        return { ...product, dispatched: true };
      }
      return product;
    });
    return of(true);
  }
}
