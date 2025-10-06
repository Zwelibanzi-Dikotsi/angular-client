import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { WarehouseLocationService } from '../service/warehouse-location.service';
import { WarehouseLocation, CreateWarehouseLocationDto, UpdateWarehouseLocationDto } from '../models/api.models';

@Component({
  selector: 'app-warehouse-location-list',
  standalone: true,
  imports: [
    CommonModule, 
    MatTableModule, 
    MatButtonModule, 
    MatIconModule, 
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './warehouse-location-list.component.html',
  styleUrls: ['./warehouse-location-list.component.scss']
})
export class WarehouseLocationListComponent implements OnInit {
  displayedColumns: string[] = ['zone', 'shelf', 'bin', 'fullCode', 'actions'];
  dataSource: WarehouseLocation[] = [];
  locationForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  showForm = false;
  isEditMode = false;
  editingLocationId: string | null = null;

  constructor(
    private warehouseLocationService: WarehouseLocationService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) {
    this.locationForm = this.fb.group({
      zone: ['', Validators.required],
      shelf: ['', Validators.required],
      bin: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadWarehouseLocations();
  }

  loadWarehouseLocations(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.warehouseLocationService.getAllWarehouseLocations().subscribe({
      next: (locations: WarehouseLocation[]) => {
        this.dataSource = locations;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error || 'Failed to load warehouse locations';
        this.isLoading = false;
      }
    });
  }

  showAddForm(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.editingLocationId = null;
    this.locationForm.reset();
    this.successMessage = '';
    this.errorMessage = '';
  }

  editLocation(location: WarehouseLocation): void {
    this.showForm = true;
    this.isEditMode = true;
    this.editingLocationId = location.id;
    this.locationForm.patchValue({
      zone: location.zone,
      shelf: location.shelf,
      bin: location.bin
    });
    this.successMessage = '';
    this.errorMessage = '';
  }

  deleteLocation(location: WarehouseLocation): void {
    if (confirm(`Are you sure you want to delete location "${location.fullCode}"?`)) {
      this.warehouseLocationService.deleteWarehouseLocation(location.id).subscribe({
        next: () => {
          this.loadWarehouseLocations(); // Reload the list
          this.successMessage = 'Location deleted successfully';
        },
        error: (error) => {
          this.errorMessage = error || 'Failed to delete location';
        }
      });
    }
  }

  onSubmit(): void {
    if (this.locationForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      if (this.isEditMode && this.editingLocationId) {
        const updateData: UpdateWarehouseLocationDto = this.locationForm.value;
        this.warehouseLocationService.updateWarehouseLocation(this.editingLocationId, updateData).subscribe({
          next: (response) => {
            this.isLoading = false;
            this.successMessage = 'Location updated successfully!';
            this.showForm = false;
            this.loadWarehouseLocations();
          },
          error: (error) => {
            this.isLoading = false;
            this.errorMessage = error || 'Failed to update location';
          }
        });
      } else {
        const createData: CreateWarehouseLocationDto = this.locationForm.value;
        this.warehouseLocationService.createWarehouseLocation(createData).subscribe({
          next: (response) => {
            this.isLoading = false;
            this.successMessage = 'Location created successfully!';
            this.showForm = false;
            this.locationForm.reset();
            this.loadWarehouseLocations();
          },
          error: (error) => {
            this.isLoading = false;
            this.errorMessage = error || 'Failed to create location';
          }
        });
      }
    }
  }

  onCancel(): void {
    this.showForm = false;
    this.isEditMode = false;
    this.editingLocationId = null;
    this.locationForm.reset();
    this.errorMessage = '';
    this.successMessage = '';
  }
}