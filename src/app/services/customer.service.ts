import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Customer, CreateCustomerRequest, UpdateCustomerRequest, CustomerListResponse, CustomerCreateResponse, CustomerResponse } from '../models/customer.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  constructor(private http: HttpClient) { }

  getCustomers(): Observable<Customer[]> {
    return this.http.get<CustomerListResponse>(`${environment.apiUrl}/customers`)
      .pipe(
        map(response => response.customers)
      );
  }

  getCustomer(id: number): Observable<Customer> {
    return this.http.get<CustomerResponse>(`${environment.apiUrl}/customers/${id}`)
      .pipe(
        map(response => response.customer)
      );
  }

  createCustomer(customer: CreateCustomerRequest): Observable<Customer> {
    return this.http.post<CustomerCreateResponse>(`${environment.apiUrl}/customers`, customer)
      .pipe(
        map(response => response.customer)
      );
  }

  updateCustomer(customer: UpdateCustomerRequest): Observable<Customer> {
    return this.http.put<CustomerCreateResponse>(`${environment.apiUrl}/customers/${customer.id}`, customer)
      .pipe(
        map(response => response.customer)
      );
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/customers/${id}`);
  }

  searchCustomers(query: string): Observable<Customer[]> {
    return this.http.get<CustomerListResponse>(`${environment.apiUrl}/customers?search=${query}`)
      .pipe(
        map(response => response.customers)
      );
  }
}
