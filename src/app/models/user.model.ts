export interface User {
  id: number;
  nombreUsuario: string;
  email: string;
  nombre: string;
  apellido: string;
  rol: 'admin' | 'technician';
}

export interface LoginRequest {
  nombreUsuario: string;
  contraseña: string;
}

export interface LoginResponse {
  usuario: User;
  token: string;
  mensaje: string;
}

export interface RegisterRequest {
  nombreUsuario: string;
  email: string;
  contraseña: string;
  confirmarContraseña: string;
  nombre: string;
  apellido: string;
  rol: 'admin' | 'technician';
}
