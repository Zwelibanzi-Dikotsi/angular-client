import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { DispatchService } from '../service/dispatch.service';
import { Dispatch } from '../models/api.models';

@Component({
  selector: 'app-dispatch-list',
  standalone: true,
  imports: [
    CommonModule, 
    MatTableModule, 
    MatButtonModule, 
    MatIconModule, 
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dispatch-list.component.html',
  styleUrls: ['./dispatch-list.component.scss']
})
export class DispatchListComponent implements OnInit {
  displayedColumns: string[] = ['dispatchDate', 'destination', 'driverName', 'itemCount', 'actions'];
  dataSource: Dispatch[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private dispatchService: DispatchService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDispatches();
  }

  loadDispatches(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.dispatchService.getAllDispatches().subscribe({
      next: (dispatches: Dispatch[]) => {
        this.dataSource = dispatches;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error || 'Failed to load dispatches';
        this.isLoading = false;
      }
    });
  }

  viewDispatch(dispatch: Dispatch): void {
    this.router.navigate(['/dispatch-details', dispatch.id]);
  }

  editDispatch(dispatch: Dispatch): void {
    this.router.navigate(['/dispatch-form', dispatch.id]);
  }

  deleteDispatch(dispatch: Dispatch): void {
    if (confirm(`Are you sure you want to delete dispatch to "${dispatch.destination || 'unknown destination'}"?`)) {
      this.dispatchService.deleteDispatch(dispatch.id).subscribe({
        next: () => {
          this.loadDispatches(); // Reload the list
        },
        error: (error) => {
          this.errorMessage = error || 'Failed to delete dispatch';
        }
      });
    }
  }

  createNewDispatch(): void {
    this.router.navigate(['/dispatch-form']);
  }

  getItemCount(dispatch: Dispatch): number {
    return dispatch.dispatchItems?.length || 0;
  }
}