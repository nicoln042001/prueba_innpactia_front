import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent) },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'customers', 
    loadComponent: () => import('./components/customers/customers.component').then(m => m.CustomersComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'devices', 
    loadComponent: () => import('./components/devices/devices.component').then(m => m.DevicesComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'repairs', 
    loadComponent: () => import('./components/repairs/repairs.component').then(m => m.RepairsComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'register', 
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent)
  },
  { path: '**', redirectTo: '/dashboard' }
];
