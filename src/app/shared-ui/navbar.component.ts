import { Component, OnInit, AfterViewInit, PLATFORM_ID, Inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterModule, 
    CommonModule
  ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, AfterViewInit {
  showProductsSubmenu = false;
  currentUser: any = null;
  
  private isBrowser: boolean;
  
  constructor(
    public router: Router,
    private authService: AuthService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }
  
  ngOnInit(): void {
    // Show products submenu by default if on a products page
    if (this.router.url.includes('/products')) {
      this.showProductsSubmenu = true;
    }

    // Subscribe to current user
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngAfterViewInit(): void {
    // Only try to load Bootstrap in the browser
    if (this.isBrowser) {
      // Load Bootstrap JS with a delay to ensure DOM is ready
      setTimeout(() => this.ensureDropdownsWork(), 300);
    }
  }

  private ensureDropdownsWork(): void {
    // Direct event handlers for dropdowns
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    dropdownToggles.forEach(toggle => {
      toggle.addEventListener('click', (event) => {
        event.preventDefault();
        
        // Get the parent dropdown element
        const dropdownParent = (toggle as HTMLElement).closest('.dropdown');
        
        if (dropdownParent) {
          // Toggle the 'show' class on the parent
          dropdownParent.classList.toggle('show');
          
          // Find the dropdown menu
          const dropdownMenu = dropdownParent.querySelector('.dropdown-menu');
          if (dropdownMenu) {
            dropdownMenu.classList.toggle('show');
          }
        }
      });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.dropdown-toggle')) {
        const openDropdowns = document.querySelectorAll('.dropdown.show');
        openDropdowns.forEach(dropdown => {
          dropdown.classList.remove('show');
          const menu = dropdown.querySelector('.dropdown-menu');
          if (menu) {
            menu.classList.remove('show');
          }
        });
      }
    });
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout(event?: Event): void {    if (event) {
      event.preventDefault();
    }
    this.authService.logout();
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
