import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  hidePassword = true;
  hideConfirmPassword = true;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      nombreUsuario: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z0-9_]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      contraseña: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)]],
      confirmarContraseña: ['', [Validators.required]],
      nombre: ['', [Validators.required]],
      apellido: ['', [Validators.required]],
      rol: ['admin', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {}

  passwordMatchValidator(g: FormGroup) {
    const contraseña = g.get('contraseña')?.value;
    const confirmarContraseña = g.get('confirmarContraseña')?.value;
    return contraseña === confirmarContraseña ? null : { 'mismatch': true };
  }

  getErrorMessage(controlName: string): string {
    const control = this.registerForm.get(controlName);
    
    if (!control) return '';
    
    if (control.hasError('required')) {
      return 'Este campo es requerido';
    }
    
    if (controlName === 'nombreUsuario') {
      if (control.hasError('minlength')) {
        return 'El nombre de usuario debe tener al menos 3 caracteres';
      }
      if (control.hasError('maxlength')) {
        return 'El nombre de usuario no puede exceder 50 caracteres';
      }
      if (control.hasError('pattern')) {
        return 'El nombre de usuario solo puede contener letras, números y guiones bajos';
      }
    }
    
    if (controlName === 'contraseña') {
      if (control.hasError('minlength')) {
        return 'La contraseña debe tener al menos 8 caracteres';
      }
      if (control.hasError('pattern')) {
        return 'La contraseña debe contener al menos una letra mayúscula, una minúscula, un número y un carácter especial (@$!%*?&)';
      }
    }
    
    if (controlName === 'email' && control.hasError('email')) {
      return 'Ingrese un email válido';
    }
    
    if (controlName === 'confirmarContraseña' && this.registerForm.hasError('mismatch')) {
      return 'Las contraseñas no coinciden';
    }
    
    return '';
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.loading = true;
      const userData = this.registerForm.value;
      
      console.log('Datos del formulario:', this.registerForm.value);
      console.log('Datos a enviar al backend:', userData);
      
      this.authService.register(userData).subscribe({
        next: (response) => {
          console.log('Respuesta exitosa:', response);
          alert('Usuario registrado exitosamente');
          this.router.navigate(['/login']);
        },
        error: (error) => {
          this.loading = false;
          console.error('Error completo:', error);
          console.error('Status:', error.status);
          console.error('Mensaje:', error.message);
          console.error('Error del servidor:', error.error);
          
          let errorMessage = 'Error en el registro';
          if (error.error && error.error.mensaje) {
            errorMessage += ': ' + error.error.mensaje;
          } else if (error.message) {
            errorMessage += ': ' + error.message;
          }
          
          alert(errorMessage);
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
      console.log('Formulario inválido:', this.registerForm.errors);
      console.log('Errores por campo:', Object.keys(this.registerForm.controls).map(key => ({
        field: key,
        value: this.registerForm.get(key)?.value,
        errors: this.registerForm.get(key)?.errors,
        valid: this.registerForm.get(key)?.valid
      })));
    }
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
