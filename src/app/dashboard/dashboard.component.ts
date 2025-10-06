import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ProductService } from '../service/product.service';
import { DispatchService } from '../service/dispatch.service';
import { ReceivingService } from '../service/receiving.service';
import { WarehouseLocationService } from '../service/warehouse-location.service';
import { Product, Dispatch, Receiving, WarehouseLocation } from '../models/api.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    MatToolbarModule, 
    MatCardModule, 
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatListModule,
    MatDividerModule,
    MatChipsModule,
    MatButtonToggleModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentDate = new Date();
  selectedTimeframe = 'week';
  isLoading = true;
  products: Product[] = [];

  // Dashboard statistics
  stats = {
    totalProducts: 0,
    totalDispatches: 0,
    totalReceivings: 0,
    totalLocations: 0,
    lowStockProducts: 0,
    recentDispatches: [] as Dispatch[],
    recentReceivings: [] as Receiving[]
  };

  constructor(
    private router: Router,
    private productService: ProductService,
    private dispatchService: DispatchService,
    private receivingService: ReceivingService,
    private warehouseLocationService: WarehouseLocationService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;

    // Load all data in parallel
    forkJoin({
      products: this.productService.getAllProducts(),
      dispatches: this.dispatchService.getAllDispatches(),
      receivings: this.receivingService.getAllReceivings(),
      locations: this.warehouseLocationService.getAllWarehouseLocations()
    }).subscribe({
      next: (data) => {
        this.products = data.products;
        this.processData(data);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading dashboard data:', error);
        this.isLoading = false;
      }
    });
  }

  private processData(data: {
    products: Product[],
    dispatches: Dispatch[],
    receivings: Receiving[],
    locations: WarehouseLocation[]
  }): void {
    // Calculate basic statistics
    this.stats.totalProducts = data.products.length;
    this.stats.totalDispatches = data.dispatches.length;
    this.stats.totalReceivings = data.receivings.length;
    this.stats.totalLocations = data.locations.length;

    // Calculate low stock products (quantity <= 10)
    this.stats.lowStockProducts = data.products.filter(p => p.quantity <= 10).length;

    // Get recent dispatches (last 5)
    this.stats.recentDispatches = data.dispatches
      .sort((a, b) => new Date(b.dispatchDate).getTime() - new Date(a.dispatchDate).getTime())
      .slice(0, 5);

    // Get recent receivings (last 5)
    this.stats.recentReceivings = data.receivings
      .sort((a, b) => new Date(b.receivedDate).getTime() - new Date(a.receivedDate).getTime())
      .slice(0, 5);
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  getDispatchStatusClass(dispatch: Dispatch): string {
    // You can implement status logic here based on your business rules
    const daysSinceDispatch = Math.floor((new Date().getTime() - new Date(dispatch.dispatchDate).getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysSinceDispatch === 0) return 'success';
    if (daysSinceDispatch <= 2) return 'primary';
    return 'accent';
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
