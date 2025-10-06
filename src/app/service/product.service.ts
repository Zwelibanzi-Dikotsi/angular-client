import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { 
  Product, 
  CreateProductDto, 
  UpdateProductDto 
} from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private endpoint = 'Product';

  constructor(private apiService: ApiService) {}

  // Get all products
  getAllProducts(): Observable<Product[]> {
    return this.apiService.get<Product>(this.endpoint);
  }

  // Get product by ID
  getProductById(id: string): Observable<Product> {
    return this.apiService.getById<Product>(this.endpoint, id);
  }

  // Create product
  createProduct(product: CreateProductDto): Observable<Product> {
    return this.apiService.post<Product>(this.endpoint, product);
  }

  // Update product
  updateProduct(id: string, product: UpdateProductDto): Observable<Product> {
    return this.apiService.put<Product>(this.endpoint, id, product);
  }

  // Delete product
  deleteProduct(id: string): Observable<any> {
    return this.apiService.delete(this.endpoint, id);
  }
}
