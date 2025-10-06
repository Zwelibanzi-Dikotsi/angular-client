import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { 
  Dispatch, 
  DispatchItem,
  CreateDispatchDto, 
  UpdateDispatchDto,
  CreateDispatchItemDto,
  UpdateDispatchItemDto
} from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class DispatchService {
  private endpoint = 'Dispatch';
  private itemEndpoint = 'DispatchItem';

  constructor(private apiService: ApiService) {}

  // Dispatch operations
  getAllDispatches(): Observable<Dispatch[]> {
    return this.apiService.get<Dispatch>(this.endpoint);
  }

  getDispatchById(id: string): Observable<Dispatch> {
    return this.apiService.getById<Dispatch>(this.endpoint, id);
  }

  createDispatch(dispatch: CreateDispatchDto): Observable<Dispatch> {
    return this.apiService.post<Dispatch>(this.endpoint, dispatch);
  }

  updateDispatch(id: string, dispatch: Dispatch): Observable<Dispatch> {
    return this.apiService.put<Dispatch>(this.endpoint, id, dispatch);
  }

  deleteDispatch(id: string): Observable<any> {
    return this.apiService.delete(this.endpoint, id);
  }

  // Dispatch Item operations
  getAllDispatchItems(): Observable<DispatchItem[]> {
    return this.apiService.get<DispatchItem>(this.itemEndpoint);
  }

  getDispatchItemById(id: string): Observable<DispatchItem> {
    return this.apiService.getById<DispatchItem>(this.itemEndpoint, id);
  }

  createDispatchItem(item: DispatchItem): Observable<DispatchItem> {
    return this.apiService.post<DispatchItem>(this.itemEndpoint, item);
  }

  updateDispatchItem(id: string, item: UpdateDispatchItemDto): Observable<DispatchItem> {
    return this.apiService.put<DispatchItem>(this.itemEndpoint, id, item);
  }

  deleteDispatchItem(id: string): Observable<any> {
    return this.apiService.delete(this.itemEndpoint, id);
  }
}