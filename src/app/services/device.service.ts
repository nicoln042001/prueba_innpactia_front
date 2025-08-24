import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Device, CreateDeviceRequest, UpdateDeviceRequest } from '../models/device.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {
  constructor(private http: HttpClient) { }

  // Función para convertir camelCase a snake_case
  private toSnakeCase(obj: any): any {
    const snakeCaseObj: any = {};
    Object.keys(obj).forEach(key => {
      const snakeKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
      // Convertir undefined y string vacío a null para MySQL
      if (obj[key] === undefined || obj[key] === '') {
        snakeCaseObj[snakeKey] = null;
      } else {
        snakeCaseObj[snakeKey] = obj[key];
      }
    });
    return snakeCaseObj;
  }

  // Función para convertir snake_case a camelCase
  private toCamelCase(obj: any): any {
    const camelCaseObj: any = {};
    Object.keys(obj).forEach(key => {
      const camelKey = key.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());
      camelCaseObj[camelKey] = obj[key];
    });
    return camelCaseObj;
  }

  // Función para convertir array de objetos de snake_case a camelCase
  private toCamelCaseArray(arr: any[]): any[] {
    return arr.map(item => this.toCamelCase(item));
  }

  getDevices(): Observable<Device[]> {
    return this.http.get<any>(`${environment.apiUrl}/devices`).pipe(
      map(response => {
        // El backend devuelve { devices: [...], pagination: {...} }
        if (response.devices) {
          return this.toCamelCaseArray(response.devices);
        }
        return this.toCamelCaseArray(response);
      })
    );
  }

  getDevice(id: number): Observable<Device> {
    return this.http.get<any>(`${environment.apiUrl}/devices/${id}`).pipe(
      map(response => {
        // El backend devuelve { device: {...} }
        if (response.device) {
          return this.toCamelCase(response.device);
        }
        return this.toCamelCase(response);
      })
    );
  }

  getDevicesByCustomer(customerId: number): Observable<Device[]> {
    return this.http.get<any>(`${environment.apiUrl}/customers/${customerId}/devices`).pipe(
      map(response => {
        // El backend devuelve { devices: [...] }
        if (response.devices) {
          return this.toCamelCaseArray(response.devices);
        }
        return this.toCamelCaseArray(response);
      })
    );
  }

  createDevice(device: CreateDeviceRequest): Observable<Device> {
    // Convertir los datos de camelCase a snake_case antes de enviar
    const snakeCaseDevice = this.toSnakeCase(device);
    console.log('=== DEBUG CREATE DEVICE ===');
    console.log('Datos originales (camelCase):', device);
    console.log('Datos transformados (snake_case):', snakeCaseDevice);
    console.log('URL de la petición:', `${environment.apiUrl}/devices`);
    console.log('================================');
    
    return this.http.post<any>(`${environment.apiUrl}/devices`, snakeCaseDevice).pipe(
      map(response => {
        console.log('Respuesta exitosa del backend:', response);
        // El backend devuelve { message: '...', device: {...} }
        if (response.device) {
          return this.toCamelCase(response.device);
        }
        return this.toCamelCase(response);
      })
    );
  }

  updateDevice(device: UpdateDeviceRequest): Observable<Device> {
    // Convertir los datos de camelCase a snake_case antes de enviar
    const snakeCaseDevice = this.toSnakeCase(device);
    return this.http.put<any>(`${environment.apiUrl}/devices/${device.id}`, snakeCaseDevice).pipe(
      map(response => {
        // El backend devuelve { message: '...', device: {...} }
        if (response.device) {
          return this.toCamelCase(response.device);
        }
        return this.toCamelCase(response);
      })
    );
  }

  deleteDevice(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/devices/${id}`);
  }

  searchDevices(query: string): Observable<Device[]> {
    // Comentado temporalmente - el backend no tiene ruta de búsqueda implementada
    /*
    return this.http.get<any>(`${environment.apiUrl}/devices/search?q=${query}`).pipe(
      map(response => {
        // El backend devuelve { devices: [...], pagination: {...} }
        if (response.devices) {
          return this.toCamelCaseArray(response.devices);
        }
        return this.toCamelCaseArray(response);
      })
    );
    */
    // Por ahora, devolver un observable vacío
    return new Observable<Device[]>(observer => {
      observer.next([]);
      observer.complete();
    });
  }
}
