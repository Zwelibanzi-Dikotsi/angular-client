import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  private toastSubject = new BehaviorSubject<{message: string, type: 'success' | 'error' | 'info'} | null>(null);
  public toast$ = this.toastSubject.asObservable();

  constructor() {}

  setLoading(loading: boolean): void {
    this.loadingSubject.next(loading);
  }

  showToast(message: string, type: 'success' | 'error' | 'info' = 'info'): void {
    this.toastSubject.next({ message, type });
    
    // Auto-hide toast after 5 seconds
    setTimeout(() => {
      this.hideToast();
    }, 5000);
  }

  hideToast(): void {
    this.toastSubject.next(null);
  }

  // Utility methods
  formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
