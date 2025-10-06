import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ManifestService {
  private apiUrl = '/api/manifests';

  constructor(private http: HttpClient) {}

  createManifest(manifestData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, manifestData);
  }

  attachProducts(manifestId: string, products: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/${manifestId}/products`, { products });
  }

  listManifests(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}`);
  }

  getManifestDetails(manifestId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${manifestId}`);
  }
}
