import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DeviceService } from '../../services/device.service';
import { CustomerService } from '../../services/customer.service';
import { Device, CreateDeviceRequest, UpdateDeviceRequest } from '../../models/device.model';
import { Customer } from '../../models/customer.model';

@Component({
  selector: 'app-devices',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './devices.component.html',
  styleUrls: ['./devices.component.css']
})
export class DevicesComponent implements OnInit {
  devices: Device[] = [];
  customers: Customer[] = [];
  loading = false;
  showForm = false;
  editingDevice: Device | null = null;
  deviceForm: FormGroup;
  searchQuery = '';
  currentPage = 1;
  itemsPerPage = 10;

  constructor(
    private deviceService: DeviceService,
    private customerService: CustomerService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.deviceForm = this.fb.group({
      customerId: ['', [Validators.required]],
      brand: ['', [Validators.required]],
      model: ['', [Validators.required]],
      serialNumber: ['', [Validators.required]],
      color: ['', [Validators.required]],
      conditionDescription: ['good', [Validators.required]],
      imei: [''],
      password: [''],
      accessories: ['']
    });
  }

  ngOnInit(): void {
    this.loadDevices();
    this.loadCustomers();
  }

  loadDevices(): void {
    this.loading = true;
    this.deviceService.getDevices().subscribe({
      next: (devices) => {
        this.devices = devices || [];
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.devices = []; // Asegurar que siempre sea un array
        alert('Error al cargar dispositivos: ' + error.message);
      }
    });
  }

  loadCustomers(): void {
    this.customerService.getCustomers().subscribe({
      next: (customers) => {
        this.customers = customers || [];
      },
      error: (error) => {
        this.customers = []; // Asegurar que siempre sea un array
        alert('Error al cargar clientes: ' + error.message);
      }
    });
  }

  addDevice(): void {
    this.showForm = true;
    this.editingDevice = null;
    this.deviceForm.reset();
    this.deviceForm.patchValue({ conditionDescription: 'good' });
  }

  editDevice(device: Device): void {
    this.editingDevice = device;
    this.showForm = true;
    this.deviceForm.patchValue(device);
  }

  saveDevice(): void {
    if (this.deviceForm.valid) {
      const deviceData = this.deviceForm.value;
      
      // Agregar logs para debug
      console.log('Datos del formulario:', deviceData);
      console.log('Formulario válido:', this.deviceForm.valid);
      
      if (this.editingDevice) {
        // Asegurar que todos los campos estén presentes con valores válidos para actualización
        const deviceDataForAPI = {
          customerId: parseInt(deviceData.customerId) || null,
          brand: deviceData.brand || '',
          model: deviceData.model || '',
          serialNumber: deviceData.serialNumber || '',
          color: deviceData.color || '',
          conditionDescription: deviceData.conditionDescription || 'good',
          imei: deviceData.imei || null,
          password: deviceData.password || null,
          accessories: deviceData.accessories || null
        };
        
        const updateData: UpdateDeviceRequest = {
          id: this.editingDevice.id,
          ...deviceDataForAPI
        };
        
        console.log('Datos para actualizar:', updateData);
        
        this.deviceService.updateDevice(updateData).subscribe({
          next: () => {
            alert('Dispositivo actualizado exitosamente');
            this.loadDevices();
            this.cancelEdit();
          },
          error: (error) => {
            console.error('Error al actualizar:', error);
            alert('Error al actualizar dispositivo: ' + error.message);
          }
        });
      } else {
        // Asegurar que todos los campos estén presentes con valores válidos
        const deviceDataForAPI = {
          customerId: parseInt(deviceData.customerId) || null,
          brand: deviceData.brand || '',
          model: deviceData.model || '',
          serialNumber: deviceData.serialNumber || '',
          color: deviceData.color || '',
          conditionDescription: deviceData.conditionDescription || 'good',
          imei: deviceData.imei || null,
          password: deviceData.password || null,
          accessories: deviceData.accessories || null
        };
        
        console.log('Datos para crear:', deviceDataForAPI);
        
        this.deviceService.createDevice(deviceDataForAPI).subscribe({
          next: () => {
            alert('Dispositivo creado exitosamente');
            this.loadDevices();
            this.cancelEdit();
          },
          error: (error) => {
            console.error('Error completo:', error);
            console.error('Error status:', error.status);
            console.error('Error message:', error.message);
            console.error('Error error:', error.error);
            
            let errorMessage = 'Error al crear dispositivo';
            
            if (error.status === 400) {
              if (error.error && error.error.details) {
                errorMessage += ':\n' + error.error.details.map((detail: any) => 
                  `${detail.param}: ${detail.msg}`
                ).join('\n');
              } else if (error.error && error.error.message) {
                errorMessage += ': ' + error.error.message;
              } else {
                errorMessage += ': Error de validación del servidor';
              }
            } else if (error.error && error.error.message) {
              errorMessage += ': ' + error.error.message;
            }
            
            alert(errorMessage);
          }
        });
      }
    } else {
      console.log('Formulario inválido:', this.deviceForm.errors);
      console.log('Estado de los campos:', this.deviceForm.value);
    }
  }

  deleteDevice(device: Device): void {
    if (confirm(`¿Está seguro de eliminar el dispositivo ${device.brand} ${device.model}?`)) {
      this.deviceService.deleteDevice(device.id).subscribe({
        next: () => {
          alert('Dispositivo eliminado exitosamente');
          this.loadDevices();
        },
        error: (error) => {
          alert('Error al eliminar dispositivo: ' + error.message);
        }
      });
    }
  }

  cancelEdit(): void {
    this.showForm = false;
    this.editingDevice = null;
    this.deviceForm.reset();
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  getCustomerName(customerId: number): string {
    const customer = this.customers.find(c => c.id === customerId);
    return customer ? `${customer.first_name} ${customer.last_name}` : 'Cliente no encontrado';
  }

  getConditionColor(condition: string): string {
    switch (condition) {
      case 'excellent': return 'success';
      case 'good': return 'info';
      case 'fair': return 'warning';
      case 'poor': return 'danger';
      default: return 'secondary';
    }
  }

  getConditionText(condition: string): string {
    switch (condition) {
      case 'excellent': return 'Excelente';
      case 'good': return 'Bueno';
      case 'fair': return 'Regular';
      case 'poor': return 'Malo';
      default: return condition;
    }
  }

  searchDevices(): void {
    // Comentado temporalmente - el backend no tiene ruta de búsqueda implementada
    /*
    if (this.searchQuery.trim()) {
      this.deviceService.searchDevices(this.searchQuery).subscribe({
        next: (devices) => {
          this.devices = devices || [];
        },
        error: (error) => {
          this.devices = []; // Asegurar que siempre sea un array
          alert('Error en la búsqueda: ' + error.message);
        }
      });
    } else {
      this.loadDevices();
    }
    */
    // Por ahora, solo recargar todos los dispositivos
    this.loadDevices();
  }

  get paginatedDevices(): Device[] {
    if (!Array.isArray(this.devices) || this.devices.length === 0) {
      return [];
    }
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.devices.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    if (!Array.isArray(this.devices) || this.devices.length === 0) {
      return 0;
    }
    return Math.ceil(this.devices.length / this.itemsPerPage);
  }

  changePage(page: number): void {
    this.currentPage = page;
  }
}
