import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CustomerService } from '../../services/customer.service';
import { DeviceService } from '../../services/device.service';
import { RepairService } from '../../services/repair.service';
import { RepairsResponse } from '../../models/repair.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: any;
  stats = {
    customers: 0,
    devices: 0,
    repairs: 0,
    pendingRepairs: 0,
    inProgressRepairs: 0,
    completedRepairs: 0,
    totalRevenue: 0
  };

  constructor(
    private authService: AuthService,
    private customerService: CustomerService,
    private deviceService: DeviceService,
    private repairService: RepairService,
    private router: Router
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.customerService.getCustomers().subscribe({
      next: (customers) => {
        this.stats.customers = Array.isArray(customers) ? customers.length : 0;
      },
      error: (error) => {
        console.error('Error cargando clientes:', error);
        this.stats.customers = 0;
      }
    });

    this.deviceService.getDevices().subscribe({
      next: (devices) => {
        this.stats.devices = Array.isArray(devices) ? devices.length : 0;
      },
      error: (error) => {
        console.error('Error cargando dispositivos:', error);
        this.stats.devices = 0;
      }
    });

    this.repairService.getRepairs().subscribe({
      next: (response: any) => {
        console.log('🔧 Respuesta completa de getRepairs:', response);
        
        // La API devuelve { repairs: [...], pagination: {...} }
        let repairs = [];
        if (response && response.repairs && Array.isArray(response.repairs)) {
          repairs = response.repairs;
        }
        
        console.log('🔧 Repairs extraídos:', repairs);
        console.log('🔧 Cantidad de repairs:', repairs.length);
        
        this.stats.repairs = repairs.length;
        this.stats.pendingRepairs = repairs.filter((r: any) => r.status === 'pending').length;
      },
      error: (error) => {
        console.error('Error cargando reparaciones:', error);
        this.stats.repairs = 0;
        this.stats.pendingRepairs = 0;
      }
    });
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  logout(): void {
    console.log('🚪 Iniciando logout...');
    try {
      this.authService.logout();
      console.log('🚪 Usuario deslogueado del servicio');
      this.router.navigate(['/login']);
      console.log('🚪 Navegando a login');
    } catch (error) {
      console.error('🚪 Error durante logout:', error);
    }
  }

  onLogoutClick(event: Event): void {
    event.preventDefault();
    this.logout();
  }
}
