import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProductService } from '../service/product.service';
import { DispatchService } from '../service/dispatch.service';
import { Product, DispatchItem, Dispatch } from '../models/api.models';

export interface DispatchDialogData {
  dispatchId: string;
  dispatch: Dispatch;
}

@Component({
  selector: 'app-dispatch-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dispatch-dialog.component.html',
  styleUrls: ['./dispatch-dialog.component.scss']
})
export class DispatchDialogComponent implements OnInit {
  itemForm: FormGroup;
  products: Product[] = [];
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private dispatchService: DispatchService,
    private dialogRef: MatDialogRef<DispatchDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DispatchDialogData
  ) {
    this.itemForm = this.fb.group({
      productId: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getAllProducts().subscribe({
      next: (products: Product[]) => {
        this.products = products.filter(p => p.quantity > 0);
        this.isLoading = false;
      },
      error: (error: any) => {
        this.errorMessage = error || 'Failed to load products';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.itemForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const formValues = this.itemForm.value;
    
    // Create a new dispatch item
    const newItem: DispatchItem = {
      id: '00000000-0000-0000-0000-000000000000', // This will be assigned by the server
      dispatchId: this.data.dispatchId,
      productId: formValues.productId,
      quantity: formValues.quantity
    };
    
    // Clone the current dispatch
    const updatedDispatch: Dispatch = { ...this.data.dispatch };
    
    // Ensure dispatchItems array exists
    if (!updatedDispatch.dispatchItems) {
      updatedDispatch.dispatchItems = [];
    }
    
    // Add the new item to the array
    updatedDispatch.dispatchItems.push(newItem);
    
    // Update the dispatch with the new item
    this.dispatchService.updateDispatch(this.data.dispatchId, updatedDispatch).subscribe({
      next: (dispatch) => {
        this.isSubmitting = false;
        this.dialogRef.close(dispatch);
      },
      error: (error: any) => {
        console.error('Error updating dispatch:', error);
        if (typeof error === 'string') {
          this.errorMessage = error;
        } else if (error instanceof Error) {
          this.errorMessage = error.message;
        } else {
          this.errorMessage = 'Failed to add item to dispatch. Please try again.';
        }
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  getMaxQuantity(): number {
    const productId = this.itemForm.get('productId')?.value;
    const selectedProduct = this.products.find(p => p.id === productId);
    return selectedProduct?.quantity || 1;
  }
}
