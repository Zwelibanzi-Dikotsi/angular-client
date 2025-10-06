import { Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { ProductCaptureComponent } from './product-capture/product-capture.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductLocationComponent } from './product-location/product-location.component';
import { ManifestCreateComponent } from './manifest-create/manifest-create.component';
import { ManifestListComponent } from './manifest-list/manifest-list.component';
import { DashboardComponent } from './dashboard';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DispatchListComponent } from './dispatch-list/dispatch-list.component';
import { DispatchDetailsComponent } from './dispatch-details/dispatch-details.component';
import { DispatchFormComponent } from './dispatch-form/dispatch-form.component';
import { ReceivingListComponent } from './receiving-list/receiving-list.component';
import { WarehouseLocationListComponent } from './warehouse-location-list/warehouse-location-list.component';

export const routes: Routes = [
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'dashboard', component: DashboardComponent },
    
    // Product routes
    { path: 'products', component: ProductComponent },
    { path: 'product-capture', component: ProductCaptureComponent },
    { path: 'product-capture/:id', component: ProductCaptureComponent },
    { path: 'product-list', component: ProductListComponent },
    { path: 'product-location', component: ProductLocationComponent },
    
    // Dispatch routes
    { path: 'dispatch-list', component: DispatchListComponent },
    { path: 'dispatch-details/:id', component: DispatchDetailsComponent },
    { path: 'dispatch-form', component: DispatchFormComponent },
    { path: 'dispatch-form/:id', component: DispatchFormComponent },
    
    // Receiving routes
    { path: 'receiving-list', component: ReceivingListComponent },
    
    // Warehouse Location routes
    { path: 'warehouse-locations', component: WarehouseLocationListComponent },
    
    // Manifest routes (existing)
    { path: 'manifests', component: ManifestListComponent },
    { path: 'manifests/create', component: ManifestCreateComponent },
    
    // Legacy redirects
    { path: 'products/capture', redirectTo: '/product-capture', pathMatch: 'full' },
    { path: 'products/list', redirectTo: '/product-list', pathMatch: 'full' },
    { path: 'dispatch', redirectTo: '/dispatch-list', pathMatch: 'full' },
    { path: 'locations', redirectTo: '/warehouse-locations', pathMatch: 'full' },
    
    // Catch all route
    { path: '**', redirectTo: '/dashboard' }
];