import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Repair, CreateRepairRequest, UpdateRepairRequest, RepairsResponse } from '../models/repair.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RepairService {
  constructor(private http: HttpClient) { }

  getRepairs(): Observable<RepairsResponse> {
    return this.http.get<RepairsResponse>(`${environment.apiUrl}/repairs`);
  }

  getRepair(id: number): Observable<Repair> {
    return this.http.get<Repair>(`${environment.apiUrl}/repairs/${id}`);
  }

  getRepairsByCustomer(customerId: number): Observable<Repair[]> {
    return this.http.get<Repair[]>(`${environment.apiUrl}/customers/${customerId}/repairs`);
  }

  getRepairsByDevice(deviceId: number): Observable<Repair[]> {
    return this.http.get<Repair[]>(`${environment.apiUrl}/devices/${deviceId}/repairs`);
  }

  createRepair(repair: CreateRepairRequest): Observable<Repair> {
    return this.http.post<Repair>(`${environment.apiUrl}/repairs`, repair);
  }

  updateRepair(repair: UpdateRepairRequest): Observable<Repair> {
    console.log('🔧 RepairService.updateRepair - Datos a enviar:', repair);
    console.log('🔧 URL:', `${environment.apiUrl}/repairs/${repair.id}`);
    return this.http.put<Repair>(`${environment.apiUrl}/repairs/${repair.id}`, repair);
  }

  deleteRepair(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/repairs/${id}`);
  }

  updateRepairStatus(id: number, status: string): Observable<Repair> {
    return this.http.patch<Repair>(`${environment.apiUrl}/repairs/${id}/status`, { status });
  }

  searchRepairs(query: string): Observable<Repair[]> {
    return this.http.get<Repair[]>(`${environment.apiUrl}/repairs/search?q=${query}`);
  }

  getRepairsByStatus(status: string): Observable<Repair[]> {
    return this.http.get<Repair[]>(`${environment.apiUrl}/repairs/status/${status}`);
  }
}
