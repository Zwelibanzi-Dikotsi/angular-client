import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ReceivingService } from '../service/receiving.service';
import { ProductService } from '../service/product.service';
import { Receiving, CreateReceivingDto, UpdateReceivingDto, Product } from '../models/api.models';

@Component({
  selector: 'app-receiving-list',
  standalone: true,
  imports: [
    CommonModule, 
    MatTableModule, 
    MatButtonModule, 
    MatIconModule, 
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './receiving-list.component.html',
  styleUrls: ['./receiving-list.component.scss']
})
export class ReceivingListComponent implements OnInit {
  displayedColumns: string[] = ['product', 'quantityReceived', 'receivedDate', 'receivedBy', 'actions'];
  dataSource: Receiving[] = [];
  receivingForm: FormGroup;
  products: Product[] = [];
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  showForm = false;
  isEditMode = false;
  editingReceivingId: string | null = null;

  constructor(
    private receivingService: ReceivingService,
    private productService: ProductService,
    private fb: FormBuilder
  ) {
    this.receivingForm = this.fb.group({
      productId: ['', Validators.required],
      quantityReceived: [1, [Validators.required, Validators.min(1)]],
      receivedDate: [new Date(), Validators.required],
      receivedBy: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadReceivings();
    this.loadProducts();
  }

  loadReceivings(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.receivingService.getAllReceivings().subscribe({
      next: (receivings: Receiving[]) => {
        this.dataSource = receivings;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error || 'Failed to load receivings';
        this.isLoading = false;
      }
    });
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (products: Product[]) => {
        this.products = products;
      },
      error: (error) => {
        console.error('Failed to load products:', error);
      }
    });
  }

  showAddForm(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.editingReceivingId = null;
    this.receivingForm.reset();
    this.receivingForm.patchValue({
      quantityReceived: 1,
      receivedDate: new Date()
    });
    this.successMessage = '';
    this.errorMessage = '';
  }

  editReceiving(receiving: Receiving): void {
    this.showForm = true;
    this.isEditMode = true;
    this.editingReceivingId = receiving.id;
    this.receivingForm.patchValue({
      productId: receiving.productId,
      quantityReceived: receiving.quantityReceived,
      receivedDate: new Date(receiving.receivedDate),
      receivedBy: receiving.receivedBy
    });
    this.successMessage = '';
    this.errorMessage = '';
  }

  deleteReceiving(receiving: Receiving): void {
    const productName = receiving.product?.name || 'Unknown Product';
    if (confirm(`Are you sure you want to delete receiving record for "${productName}"?`)) {
      this.receivingService.deleteReceiving(receiving.id).subscribe({
        next: () => {
          this.loadReceivings(); // Reload the list
          this.successMessage = 'Receiving record deleted successfully';
        },
        error: (error) => {
          this.errorMessage = error || 'Failed to delete receiving record';
        }
      });
    }
  }

  onSubmit(): void {
    if (this.receivingForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      if (this.isEditMode && this.editingReceivingId) {
        const updateData: UpdateReceivingDto = this.receivingForm.value;
        this.receivingService.updateReceiving(this.editingReceivingId, updateData).subscribe({
          next: (response) => {
            this.isLoading = false;
            this.successMessage = 'Receiving record updated successfully!';
            this.showForm = false;
            this.loadReceivings();
          },
          error: (error) => {
            this.isLoading = false;
            this.errorMessage = error || 'Failed to update receiving record';
          }
        });
      } else {
        const createData: CreateReceivingDto = this.receivingForm.value;
        this.receivingService.createReceiving(createData).subscribe({
          next: (response) => {
            this.isLoading = false;
            this.successMessage = 'Receiving record created successfully!';
            this.showForm = false;
            this.receivingForm.reset();
            this.receivingForm.patchValue({
              quantityReceived: 1,
              receivedDate: new Date()
            });
            this.loadReceivings();
          },
          error: (error) => {
            this.isLoading = false;
            this.errorMessage = error || 'Failed to create receiving record';
          }
        });
      }
    }
  }

  onCancel(): void {
    this.showForm = false;
    this.isEditMode = false;
    this.editingReceivingId = null;
    this.receivingForm.reset();
    this.errorMessage = '';
    this.successMessage = '';
  }

  getProductName(receiving: Receiving): string {
    // First try to get the name from the receiving.product object
    if (receiving.product?.name) {
      return receiving.product.name;
    }
    
    // If receiving.product is null but we have a productId, look it up from our products array
    if (receiving.productId && this.products.length > 0) {
      const product = this.products.find(p => p.id === receiving.productId);
      return product?.name || 'Unknown Product';
    }
    
    return 'Unknown Product';
  }
}