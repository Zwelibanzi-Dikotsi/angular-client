import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { DispatchService } from '../service/dispatch.service';
import { Dispatch, DispatchItem } from '../models/api.models';
import { DispatchDialogComponent } from '../dispatch-list/dispatch-dialog.component';

@Component({
  selector: 'app-dispatch-details',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  templateUrl: './dispatch-details.component.html',
  styleUrls: ['./dispatch-details.component.scss']
})
export class DispatchDetailsComponent implements OnInit {
  dispatch: Dispatch | null = null;
  isLoading = false;
  errorMessage = '';
  displayedColumns: string[] = ['product', 'quantity', 'actions'];
  
  constructor(
    private dispatchService: DispatchService,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadDispatch(id);
      } else {
        this.errorMessage = 'No dispatch ID provided';
      }
    });
  }

  loadDispatch(id: string): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.dispatchService.getDispatchById(id).subscribe({
      next: (dispatch: Dispatch) => {
        this.dispatch = dispatch;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error || 'Failed to load dispatch details';
        this.isLoading = false;
      }
    });
  }

  deleteItem(item: DispatchItem): void {
    if (confirm('Are you sure you want to remove this item from the dispatch?')) {
      this.dispatchService.deleteDispatchItem(item.id).subscribe({
        next: () => {
          // Reload the dispatch to get updated items
          if (this.dispatch) {
            this.loadDispatch(this.dispatch.id);
          }
        },
        error: (error) => {
          this.errorMessage = error || 'Failed to delete dispatch item';
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/dispatch-list']);
  }

  editDispatch(): void {
    if (this.dispatch) {
      this.router.navigate(['/dispatch-form', { id: this.dispatch.id }]);
    }
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleString();
  }
  
  addItem(): void {
    if (!this.dispatch) return;
    
    const dialogRef = this.dialog.open(DispatchDialogComponent, {
      width: '500px',
      data: { 
        dispatchId: this.dispatch.id,
        dispatch: this.dispatch
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Reload the dispatch to get updated items
        this.loadDispatch(this.dispatch!.id);
      }
    });
  }
}
