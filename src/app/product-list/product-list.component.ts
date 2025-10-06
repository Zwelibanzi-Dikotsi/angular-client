import { Component, OnInit } from '@angular/core';
import { ProductService } from '../service/product.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Product } from '../models/api.models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  displayedColumns: string[] = ['sku', 'name', 'quantity', 'locationCode', 'receivedDate', 'actions'];
  dataSource: Product[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.productService.getAllProducts().subscribe({
      next: (products: Product[]) => {
        this.dataSource = products;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error || 'Failed to load products';
        this.isLoading = false;
      }
    });
  }

  editProduct(product: Product): void {
    this.router.navigate(['/product-capture', { id: product.id }]);
  }

  deleteProduct(product: Product): void {
    if (confirm(`Are you sure you want to delete product "${product.name}"?`)) {
      this.productService.deleteProduct(product.id).subscribe({
        next: () => {
          this.loadProducts(); // Reload the list
        },
        error: (error) => {
          this.errorMessage = error || 'Failed to delete product';
        }
      });
    }
  }

  createNewProduct(): void {
    this.router.navigate(['/product-capture']);
  }
}
