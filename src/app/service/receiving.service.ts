import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { 
  Receiving, 
  CreateReceivingDto, 
  UpdateReceivingDto 
} from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class ReceivingService {
  private endpoint = 'Receiving';

  constructor(private apiService: ApiService) {}

  // Get all receivings
  getAllReceivings(): Observable<Receiving[]> {
    return this.apiService.get<Receiving>(this.endpoint);
  }

  // Get receiving by ID
  getReceivingById(id: string): Observable<Receiving> {
    return this.apiService.getById<Receiving>(this.endpoint, id);
  }

  // Create receiving
  createReceiving(receiving: CreateReceivingDto): Observable<Receiving> {
    return this.apiService.post<Receiving>(this.endpoint, receiving);
  }

  // Update receiving
  updateReceiving(id: string, receiving: UpdateReceivingDto): Observable<Receiving> {
    return this.apiService.put<Receiving>(this.endpoint, id, receiving);
  }

  // Delete receiving
  deleteReceiving(id: string): Observable<any> {
    return this.apiService.delete(this.endpoint, id);
  }
}