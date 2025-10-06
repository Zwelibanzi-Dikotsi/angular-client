import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatListModule } from '@angular/material/list';

interface Bin {
  name: string;
  products: string[];
}

@Component({
  selector: 'app-product-location',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatListModule],
  templateUrl: './product-location.component.html',
  styleUrls: ['./product-location.component.scss']
})
export class ProductLocationComponent {
  bins: Bin[] = [
    { name: 'A1', products: ['Product 1', 'Product 2'] },
    { name: 'A2', products: ['Product 3'] },
    { name: 'B1', products: [] },
    { name: 'B2', products: ['Product 4', 'Product 5', 'Product 6'] }
  ];
}
