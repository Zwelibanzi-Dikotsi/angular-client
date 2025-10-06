import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../service/product.service';
import { WarehouseLocationService } from '../service/warehouse-location.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Product, CreateProductDto, UpdateProductDto, WarehouseLocation } from '../models/api.models';

@Component({
  selector: 'app-product-capture',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatOptionModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './product-capture.component.html',
  styleUrls: ['./product-capture.component.scss']
})
export class ProductCaptureComponent implements OnInit {
  productForm: FormGroup;
  warehouseLocations: WarehouseLocation[] = [];
  isEditMode = false;
  productId: string | null = null;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder, 
    private productService: ProductService,
    private warehouseLocationService: WarehouseLocationService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      sku: ['', Validators.required],
      name: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(0)]],
      locationCode: ['', Validators.required],
      receivedDate: [new Date(), Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadWarehouseLocations();
      // Check if we're in edit mode
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.productId = params['id'];
        if (this.productId) {
          this.loadProduct(this.productId);
        }
      }
    });
  }

  loadWarehouseLocations(): void {
    this.warehouseLocationService.getAllWarehouseLocations().subscribe({
      next: (locations) => {
        this.warehouseLocations = locations;
      },
      error: (error) => {
        console.error('Failed to load warehouse locations:', error);
      }
    });
  }

  loadProduct(id: string): void {
    this.isLoading = true;
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          sku: product.sku,
          name: product.name,
          quantity: product.quantity,
          locationCode: product.locationCode,
          receivedDate: new Date(product.receivedDate)
        });
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error || 'Failed to load product';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      if (this.isEditMode && this.productId) {
        const updateData: UpdateProductDto = this.productForm.value;
        this.productService.updateProduct(this.productId, updateData).subscribe({
          next: (response) => {
            this.isLoading = false;
            this.successMessage = 'Product updated successfully!';
            setTimeout(() => {
              this.router.navigate(['/product-list']);
            }, 1500);
          },
          error: (error) => {
            this.isLoading = false;
            this.errorMessage = error || 'Failed to update product';
          }
        });
      } else {
        const createData: CreateProductDto = this.productForm.value;
        this.productService.createProduct(createData).subscribe({
          next: (response) => {
            this.isLoading = false;
            this.successMessage = 'Product created successfully!';
            this.productForm.reset();
            this.productForm.patchValue({
              quantity: 1,
              receivedDate: new Date()
            });
          },
          error: (error) => {
            this.isLoading = false;
            this.errorMessage = error || 'Failed to create product';
          }
        });
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/product-list']);
  }
}
