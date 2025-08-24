import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer, CreateCustomerRequest, UpdateCustomerRequest } from '../../models/customer.model';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {
  customers: Customer[] = [];
  loading = false;
  showForm = false;
  editingCustomer: Customer | null = null;
  customerForm: FormGroup;
  searchQuery = '';
  currentPage = 1;
  itemsPerPage = 10;

  constructor(
    private customerService: CustomerService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.customerForm = this.fb.group({
      first_name: ['', [Validators.required]],
      last_name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      address: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.customerService.getCustomers().subscribe({
      next: (customers) => {
        this.customers = customers || [];
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.customers = []; // Asegurar que siempre sea un array
        alert('Error al cargar clientes: ' + error.message);
      }
    });
  }

  addCustomer(): void {
    this.showForm = true;
    this.editingCustomer = null;
    this.customerForm.reset();
  }

  editCustomer(customer: Customer): void {
    this.editingCustomer = customer;
    this.showForm = true;
    this.customerForm.patchValue(customer);
  }

  saveCustomer(): void {
    if (this.customerForm.valid) {
      const customerData = this.customerForm.value;
      
      if (this.editingCustomer) {
        const updateData: UpdateCustomerRequest = {
          id: this.editingCustomer.id,
          ...customerData
        };
        
        this.customerService.updateCustomer(updateData).subscribe({
          next: () => {
            alert('Cliente actualizado exitosamente');
            this.loadCustomers();
            this.cancelEdit();
          },
          error: (error) => {
            alert('Error al actualizar cliente: ' + error.message);
          }
        });
      } else {
        this.customerService.createCustomer(customerData).subscribe({
          next: () => {
            alert('Cliente creado exitosamente');
            this.loadCustomers();
            this.cancelEdit();
          },
          error: (error) => {
            alert('Error al crear cliente: ' + error.message);
          }
        });
      }
    }
  }

  deleteCustomer(customer: Customer): void {
    if (confirm(`¿Está seguro de eliminar al cliente ${customer.first_name} ${customer.last_name}?`)) {
      this.customerService.deleteCustomer(customer.id).subscribe({
        next: () => {
          alert('Cliente eliminado exitosamente');
          this.loadCustomers();
        },
        error: (error) => {
          alert('Error al eliminar cliente: ' + error.message);
        }
      });
    }
  }

  cancelEdit(): void {
    this.showForm = false;
    this.editingCustomer = null;
    this.customerForm.reset();
  }

  searchCustomers(): void {
    if (this.searchQuery.trim()) {
      this.customerService.searchCustomers(this.searchQuery).subscribe({
        next: (customers) => {
          this.customers = customers || [];
        },
        error: (error) => {
          this.customers = []; // Asegurar que siempre sea un array
          alert('Error en la búsqueda: ' + error.message);
        }
      });
    } else {
      this.loadCustomers();
    }
  }

  get paginatedCustomers(): Customer[] {
    if (!Array.isArray(this.customers) || this.customers.length === 0) {
      return [];
    }
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.customers.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    if (!Array.isArray(this.customers) || this.customers.length === 0) {
      return 0;
    }
    return Math.ceil(this.customers.length / this.itemsPerPage);
  }

  changePage(page: number): void {
    this.currentPage = page;
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
