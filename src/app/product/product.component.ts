import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../service/product.service';
import { CreateProductDto } from '../models/api.models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent {
  productForm: FormGroup;
  isSubmitting = false;
  submitMessage = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService
  ) {
    this.productForm = this.fb.group({
      sku: ['', [Validators.required, Validators.minLength(1)]],
      name: ['', [Validators.required, Validators.minLength(1)]],
      quantity: [1, [Validators.required, Validators.min(1)]],
      locationCode: ['', [Validators.required, Validators.minLength(1)]],
      receivedDate: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  onSubmit() {
    if (this.productForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      this.submitMessage = '';

      // Prepare the product data to match the API's Product schema exactly
      const formValue = this.productForm.value;
      const productData = {
        sku: formValue.sku?.trim() || null,
        name: formValue.name?.trim() || null,
        quantity: parseInt(formValue.quantity, 10),
        locationCode: formValue.locationCode?.trim() || null,
        receivedDate: new Date(formValue.receivedDate).toISOString()
      };

      // Validate the date
      const dateCheck = new Date(formValue.receivedDate);
      if (isNaN(dateCheck.getTime())) {
        this.submitMessage = 'Error: Invalid date format';
        this.isSubmitting = false;
        return;
      }

      console.log('Sending product data:', productData);

      this.productService.createProduct(productData).subscribe({
        next: (response) => {
          this.submitMessage = 'Product created successfully!';
          this.productForm.reset();
          this.isSubmitting = false;
          console.log('Product created:', response);
        },
        error: (error) => {
          console.error('Full error object:', error);
          let errorMessage = 'Failed to create product';
          
          if (error.error) {
            if (typeof error.error === 'string') {
              errorMessage = error.error;
            } else if (error.error.title) {
              errorMessage = error.error.title;
            } else if (error.error.message) {
              errorMessage = error.error.message;
            } else if (error.error.errors) {
              // Handle validation errors
              const validationErrors = Object.keys(error.error.errors)
                .map(key => `${key}: ${error.error.errors[key].join(', ')}`)
                .join('; ');
              errorMessage = `Validation errors: ${validationErrors}`;
            }
          }
          
          this.submitMessage = `Error: ${errorMessage}`;
          this.isSubmitting = false;
        }
      });
    } else {
      this.submitMessage = 'Please fill in all required fields correctly.';
    }
  }
}
