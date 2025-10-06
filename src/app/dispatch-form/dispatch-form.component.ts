import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { DispatchService } from '../service/dispatch.service';
import { Dispatch, CreateDispatchDto } from '../models/api.models';

@Component({
  selector: 'app-dispatch-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatCardModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dispatch-form.component.html',
  styleUrls: ['./dispatch-form.component.scss']
})
export class DispatchFormComponent implements OnInit {
  dispatchForm: FormGroup;
  isEditMode = false;
  dispatchId: string | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private dispatchService: DispatchService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.dispatchForm = this.fb.group({
      dispatchDate: [new Date(), Validators.required],
      destination: [''],
      driverName: ['']
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.dispatchId = params.get('id');
      if (this.dispatchId) {
        this.isEditMode = true;
        this.loadDispatch(this.dispatchId);
      }
    });
  }

  loadDispatch(id: string): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.dispatchService.getDispatchById(id).subscribe({
      next: (dispatch: Dispatch) => {
        this.dispatchForm.patchValue({
          dispatchDate: new Date(dispatch.dispatchDate),
          destination: dispatch.destination || '',
          driverName: dispatch.driverName || ''
        });
        this.isLoading = false;
      },
      error: (error: any) => {
        this.errorMessage = error || 'Failed to load dispatch';
        this.isLoading = false;
        this.snackBar.open('Error loading dispatch', 'Dismiss', { duration: 5000 });
      }
    });
  }

  onSubmit(): void {
    if (this.dispatchForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const formValues = this.dispatchForm.value;
    
    if (this.isEditMode && this.dispatchId) {
      // First get the current dispatch to preserve items
      this.dispatchService.getDispatchById(this.dispatchId).subscribe({
        next: (currentDispatch: Dispatch) => {
          // Update with new values but keep existing dispatch items
          const updatedDispatch: Dispatch = {
            ...currentDispatch,
            dispatchDate: formValues.dispatchDate,
            destination: formValues.destination,
            driverName: formValues.driverName
          };
          
          // Now update the dispatch with the new data
          if (this.dispatchId) { // Make sure dispatchId is not null
            this.dispatchService.updateDispatch(this.dispatchId, updatedDispatch).subscribe({
              next: () => {
                this.isLoading = false;
                this.snackBar.open('Dispatch updated successfully', 'Dismiss', { duration: 3000 });
                this.router.navigate(['/dispatch-details', this.dispatchId]);
              },
            error: (error: any) => {
              this.errorMessage = error || 'Failed to update dispatch';
              this.isLoading = false;
              this.snackBar.open('Error updating dispatch', 'Dismiss', { duration: 5000 });
            }
          });
          } else {
            this.isLoading = false;
            this.errorMessage = 'Dispatch ID is missing';
            this.snackBar.open('Error updating dispatch: Missing ID', 'Dismiss', { duration: 5000 });
          }
        },
        error: (error: any) => {
          this.errorMessage = error || 'Failed to load dispatch';
          this.isLoading = false;
          this.snackBar.open('Error loading dispatch details', 'Dismiss', { duration: 5000 });
        }
      });
    } else {
      // Create new dispatch
      const createDto: CreateDispatchDto = {
        dispatchDate: formValues.dispatchDate,
        destination: formValues.destination,
        driverName: formValues.driverName,
        dispatchItems: []
      };
      
      this.dispatchService.createDispatch(createDto).subscribe({
        next: (dispatch: Dispatch) => {
          this.isLoading = false;
          this.snackBar.open('Dispatch created successfully', 'Dismiss', { duration: 3000 });
          this.router.navigate(['/dispatch-details', dispatch.id]);
        },
        error: (error: any) => {
          this.errorMessage = error || 'Failed to create dispatch';
          this.isLoading = false;
          this.snackBar.open('Error creating dispatch', 'Dismiss', { duration: 5000 });
        }
      });
    }
  }

  cancel(): void {
    if (this.isEditMode && this.dispatchId) {
      this.router.navigate(['/dispatch-details', this.dispatchId]);
    } else {
      this.router.navigate(['/dispatch-list']);
    }
  }
}
