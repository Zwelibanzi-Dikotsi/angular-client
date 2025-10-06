import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, inject } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule, MatSnackBarModule, MatButtonModule, MatIconModule],
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss']
})
export class ToastComponent implements OnInit {
  private snackBar = inject(MatSnackBar);
  
  @Input() message: string = '';
  @Input() type: 'success' | 'error' | 'info' | 'warning' = 'info';
  @Input() show: boolean = false;
  @Input() duration: number = 5000; // Duration in milliseconds

  ngOnInit(): void {
    // If show is true initially, show the toast
    if (this.show) {
      this.showToast();
    }
  }

  ngOnChanges(): void {
    // Watch for changes to show property
    if (this.show) {
      this.showToast();
    }
  }

  showToast(): void {
    const panelClass = `toast-${this.type}`;
    
    this.snackBar.open(this.message, 'Close', {
      duration: this.duration,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: [panelClass]
    });
    
    // Reset show property after toast is shown
    setTimeout(() => {
      this.show = false;
    }, 300);
  }
}
