import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { ProductService } from '../product-capture/product.service';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-manifest-create',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './manifest-create.component.html',
  styleUrls: ['./manifest-create.component.scss']
})
export class ManifestCreateComponent {
  manifestForm: FormGroup;
  products: any[] = [];
  dispatched = false;

  constructor(private fb: FormBuilder, private productService: ProductService, private router: Router) {
    this.manifestForm = this.fb.group({
      manifestId: [this.generateManifestId(), Validators.required],
      date: [new Date().toISOString().substring(0, 10), Validators.required],
      products: [[], Validators.required]
    });
    this.loadProducts();
  }

  generateManifestId(): string {
    return 'MANIFEST-' + Math.floor(Math.random() * 1000000);
  }

  loadProducts() {
    this.productService.getProducts().subscribe((data: any[]) => {
      this.products = data.filter(p => !p.dispatched);
    });
  }

  dispatch() {
    if (this.manifestForm.valid) {
      const selectedProducts = this.manifestForm.value.products;
      this.productService.dispatchProducts(selectedProducts).subscribe(() => {
        this.dispatched = true;
        this.loadProducts();
        this.manifestForm.reset({
          manifestId: this.generateManifestId(),
          date: new Date().toISOString().substring(0, 10),
          products: []
        });
      });
    }
  }
}
