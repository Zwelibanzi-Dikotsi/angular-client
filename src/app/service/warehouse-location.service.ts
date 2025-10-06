import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { 
  WarehouseLocation, 
  CreateWarehouseLocationDto, 
  UpdateWarehouseLocationDto 
} from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class WarehouseLocationService {
  private endpoint = 'WarehouseLocation';

  constructor(private apiService: ApiService) {}

  // Get all warehouse locations
  getAllWarehouseLocations(): Observable<WarehouseLocation[]> {
    return this.apiService.get<WarehouseLocation>(this.endpoint);
  }

  // Get warehouse location by ID
  getWarehouseLocationById(id: string): Observable<WarehouseLocation> {
    return this.apiService.getById<WarehouseLocation>(this.endpoint, id);
  }

  // Create warehouse location
  createWarehouseLocation(location: CreateWarehouseLocationDto): Observable<WarehouseLocation> {
    return this.apiService.post<WarehouseLocation>(this.endpoint, location);
  }

  // Update warehouse location
  updateWarehouseLocation(id: string, location: UpdateWarehouseLocationDto): Observable<WarehouseLocation> {
    return this.apiService.put<WarehouseLocation>(this.endpoint, id, location);
  }

  // Delete warehouse location
  deleteWarehouseLocation(id: string): Observable<any> {
    return this.apiService.delete(this.endpoint, id);
  }
}