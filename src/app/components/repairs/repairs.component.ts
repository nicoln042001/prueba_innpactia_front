import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RepairService } from '../../services/repair.service';
import { DeviceService } from '../../services/device.service';
import { CustomerService } from '../../services/customer.service';
import { Repair, CreateRepairRequest, UpdateRepairRequest } from '../../models/repair.model';
import { Device } from '../../models/device.model';
import { Customer } from '../../models/customer.model';

@Component({
  selector: 'app-repairs',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './repairs.component.html',
  styleUrls: ['./repairs.component.css']
})
export class RepairsComponent implements OnInit {
  repairs: Repair[] = [];
  devices: Device[] = [];
  customers: Customer[] = [];
  loading = false;
  showForm = false;
  editingRepair: Repair | null = null;
  repairForm: FormGroup;
  searchQuery = '';
  currentPage = 1;
  itemsPerPage = 10;

  constructor(
    private repairService: RepairService,
    private deviceService: DeviceService,
    private customerService: CustomerService,
    private fb: FormBuilder,
    private router: Router
  ) {
    console.log('Constructor ejecutado');
    this.repairForm = this.fb.group({
      device_id: ['', [Validators.required]],
      customer_id: ['', [Validators.required]],
      issue_description: ['', [Validators.required]],
      diagnosis: [''],
      repair_notes: [''],
      parts_used: [''],
      labor_cost: [0, [Validators.min(0)]],
      parts_cost: [0, [Validators.min(0)]],
      priority: ['medium', [Validators.required]],
      estimated_completion_date: [''],
      technician_id: [null]
    });
    
    console.log('Estado inicial del componente:', {
      repairs: this.repairs,
      loading: this.loading,
      showForm: this.showForm
    });
  }

  ngOnInit(): void {
    console.log('RepairsComponent ngOnInit iniciado');
    this.loadRepairs();
    this.loadDevices();
    this.loadCustomers();
    console.log('RepairsComponent ngOnInit completado');
  }

  loadRepairs(): void {
    console.log('Iniciando carga de reparaciones...');
    console.log('Estado actual del componente:', {
      repairs: this.repairs,
      loading: this.loading,
      showForm: this.showForm
    });
    
    this.loading = true;
    this.repairService.getRepairs().subscribe({
      next: (response) => {
        console.log('Respuesta completa del servicio:', response);
        console.log('Tipo de datos recibidos:', typeof response);
        console.log('¿Es array?', Array.isArray(response));
        
        // El backend devuelve un objeto con { repairs: [...], pagination: {...} }
        // Necesitamos extraer solo la propiedad repairs
        let repairs: Repair[];
        if (response && typeof response === 'object' && 'repairs' in response && Array.isArray((response as any).repairs)) {
          repairs = (response as any).repairs;
          console.log('Reparaciones extraídas de response.repairs:', repairs);
        } else if (Array.isArray(response)) {
          repairs = response;
          console.log('Respuesta es directamente un array:', repairs);
        } else {
          repairs = [];
          console.log('Formato de respuesta no reconocido, usando array vacío');
        }
        
        console.log('Reparaciones finales a asignar:', repairs);
        console.log('¿Es array final?', Array.isArray(repairs));
        console.log('Longitud final:', repairs.length);
        
        // Asignar los datos
        this.repairs = repairs;
        console.log('Después de asignar this.repairs:', this.repairs);
        console.log('¿this.repairs es array después de asignar?', Array.isArray(this.repairs));
        console.log('Longitud de this.repairs después de asignar:', this.repairs.length);
        
        this.loading = false;
        
        console.log('Reparaciones cargadas en el componente:', this.repairs);
        console.log('Estado final del componente:', {
          repairs: this.repairs,
          loading: this.loading,
          repairsLength: this.repairs.length,
          paginatedRepairs: this.paginatedRepairs,
          totalPages: this.totalPages
        });
      },
      error: (error) => {
        console.error('Error al cargar reparaciones:', error);
        console.error('Error completo:', error);
        this.loading = false;
        this.repairs = []; // Asegurar que siempre sea un array
        alert('Error al cargar reparaciones: ' + error.message);
      }
    });
  }

  loadDevices(): void {
    this.deviceService.getDevices().subscribe({
      next: (devices) => {
        this.devices = devices || [];
      },
      error: (error) => {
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

  addRepair(): void {
    this.showForm = true;
    this.editingRepair = null;
    this.repairForm.reset();
    this.repairForm.patchValue({ 
      priority: 'medium',
      labor_cost: 0,
      parts_cost: 0
    });
  }

  editRepair(repair: Repair): void {
    this.editingRepair = repair;
    this.showForm = true;
    this.repairForm.patchValue(repair);
  }

  saveRepair(): void {
    if (this.repairForm.valid) {
      const repairData = this.repairForm.value;
      console.log('Datos del formulario a enviar:', repairData);
      
      // Limpiar datos: convertir strings vacíos, undefined y null a null
      const cleanData = Object.keys(repairData).reduce((acc, key) => {
        const value = repairData[key];
        
        console.log(`Campo ${key}: valor original = "${value}", tipo = ${typeof value}`);
        
        // Convertir undefined, null, strings vacíos y 'undefined' a null
        if (value === undefined || value === null || value === '' || value === 'undefined') {
          acc[key] = null;
          console.log(`Campo ${key}: convertido a null`);
        } else {
          // Convertir campos numéricos a números
          if (key === 'labor_cost' || key === 'parts_cost' || key === 'device_id' || key === 'customer_id' || key === 'technician_id') {
            const numValue = parseFloat(value);
            if (!isNaN(numValue)) {
              acc[key] = numValue;
              console.log(`Campo ${key}: convertido a número ${numValue}`);
            } else {
              acc[key] = null;
              console.log(`Campo ${key}: valor inválido, convertido a null`);
            }
          } else if (key === 'estimated_completion_date' && value) {
            // Convertir fecha ISO a formato YYYY-MM-DD para MySQL DATE
            try {
              const date = new Date(value);
              if (!isNaN(date.getTime())) {
                const formattedDate = date.toISOString().split('T')[0]; // YYYY-MM-DD
                acc[key] = formattedDate;
                console.log(`Campo ${key}: fecha convertida a "${formattedDate}"`);
              } else {
                acc[key] = null;
                console.log(`Campo ${key}: fecha inválida, convertido a null`);
              }
            } catch (error) {
              acc[key] = null;
              console.log(`Campo ${key}: error al convertir fecha, convertido a null`);
            }
          } else {
            acc[key] = value;
            console.log(`Campo ${key}: mantenido como "${value}"`);
          }
        }
        
        return acc;
      }, {} as any);
      
      console.log('Datos limpios a enviar:', cleanData);
      
      if (this.editingRepair) {
        // PRUEBA: Enviar solo campos esenciales para identificar el problema
        const updateData: UpdateRepairRequest = {
          id: this.editingRepair.id,
          device_id: Number(cleanData.device_id),
          customer_id: Number(cleanData.customer_id),
          issue_description: String(cleanData.issue_description)
        };
        
        // Solo agregar campos que sabemos que funcionan
        if (cleanData.priority && cleanData.priority !== '') {
          updateData.priority = cleanData.priority;
        }
        
        console.log('=== PRUEBA: CAMPOS ESENCIALES ===');
        console.log('updateData final:', updateData);
        console.log('Tipos de datos:');
        Object.keys(updateData).forEach(key => {
          const value = (updateData as any)[key];
          console.log(`  ${key}: "${value}" (${typeof value})`);
        });
        console.log('==================================');
        
        this.repairService.updateRepair(updateData).subscribe({
          next: () => {
            alert('Reparación actualizada exitosamente');
            this.loadRepairs();
            this.cancelEdit();
          },
          error: (error) => {
            console.error('=== ERROR DETALLADO ===');
            console.error('Error completo:', error);
            console.error('Status:', error.status);
            console.error('Message:', error.message);
            console.error('Error:', error.error);
            console.error('=======================');
            alert('Error al actualizar reparación: ' + error.message);
          }
        });
      } else {
        this.repairService.createRepair(cleanData).subscribe({
          next: () => {
            alert('Reparación creada exitosamente');
            this.loadRepairs();
            this.cancelEdit();
          },
          error: (error) => {
            console.error('Error completo:', error);
            alert('Error al crear reparación: ' + error.message);
          }
        });
      }
    }
  }

  deleteRepair(repair: Repair): void {
    if (confirm(`¿Está seguro de eliminar la reparación #${repair.id}?`)) {
      this.repairService.deleteRepair(repair.id).subscribe({
        next: () => {
          alert('Reparación eliminada exitosamente');
          this.loadRepairs();
        },
        error: (error) => {
          alert('Error al eliminar reparación: ' + error.message);
        }
      });
    }
  }

  cancelEdit(): void {
    this.showForm = false;
    this.editingRepair = null;
    this.repairForm.reset();
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  getDeviceInfo(device_id: number): string {
    const device = this.devices.find(d => d.id === device_id);
    return device ? `${device.brand} ${device.model}` : 'Dispositivo no encontrado';
  }

  getCustomerName(customer_id: number): string {
    const customer = this.customers.find(c => c.id === customer_id);
    return customer ? `${customer.first_name} ${customer.last_name}` : 'Cliente no encontrado';
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return 'warning';
      case 'in_progress': return 'info';
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      default: return 'secondary';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'pending': return 'Pendiente';
      case 'in_progress': return 'En Progreso';
      case 'completed': return 'Completada';
      case 'cancelled': return 'Cancelada';
      default: return status;
    }
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'urgent': return 'danger';
      case 'high': return 'warning';
      case 'medium': return 'info';
      case 'low': return 'success';
      default: return 'secondary';
    }
  }

  getPriorityText(priority: string): string {
    switch (priority) {
      case 'urgent': return 'Urgente';
      case 'high': return 'Alta';
      case 'medium': return 'Media';
      case 'low': return 'Baja';
      default: return priority;
    }
  }

  searchRepairs(): void {
    if (this.searchQuery.trim()) {
      this.repairService.searchRepairs(this.searchQuery).subscribe({
        next: (repairs) => {
          this.repairs = repairs || [];
        },
        error: (error) => {
          this.repairs = []; // Asegurar que siempre sea un array
          alert('Error en la búsqueda: ' + error.message);
        }
      });
    } else {
      this.loadRepairs();
    }
  }

  get paginatedRepairs(): Repair[] {
    if (!Array.isArray(this.repairs) || this.repairs.length === 0) {
      return [];
    }
    
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const result = this.repairs.slice(startIndex, startIndex + this.itemsPerPage);
    return result;
  }

  get totalPages(): number {
    if (!Array.isArray(this.repairs) || this.repairs.length === 0) {
      return 0;
    }
    return Math.ceil(this.repairs.length / this.itemsPerPage);
  }

  changePage(page: number): void {
    this.currentPage = page;
  }
}

