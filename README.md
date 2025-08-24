# Sistema de Reparación de Teléfonos - Frontend Angular

Aplicación web para gestión de clientes, dispositivos y reparaciones de teléfonos móviles.

## 🚀 Características

- **Autenticación segura** con JWT tokens
- **Gestión de clientes** (CRUD completo)
- **Gestión de dispositivos** por cliente
- **Gestión de reparaciones** con estados y prioridades
- **Registro de usuarios administradores**
- **Interfaz responsiva** con Bootstrap 5
- **Validación de formularios** reactiva
- **Búsqueda y filtrado** de datos
- **Paginación** para listas grandes

## 🛠️ Tecnologías

- **Angular 17** - Framework principal
- **Bootstrap 5** - Framework CSS para UI
- **Bootstrap Icons** - Iconografía
- **TypeScript** - Lenguaje de programación
- **RxJS** - Programación reactiva
- **Angular Forms** - Validación de formularios

## 📦 Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd prueba-innpactia
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar el backend:**
   - Asegúrate de que el backend esté ejecutándose en `http://localhost:3000`
   - O modifica `src/environments/environment.ts` con la URL correcta

4. **Ejecutar la aplicación:**
   ```bash
   npm start
   ```

5. **Abrir en el navegador:**
   ```
   http://localhost:4200
   ```

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── login/          # Componente de login
│   │   │   └── register/       # Componente de registro
│   │   ├── dashboard/          # Panel principal
│   │   ├── customers/          # Gestión de clientes
│   │   ├── devices/            # Gestión de dispositivos
│   │   └── repairs/            # Gestión de reparaciones
│   ├── guards/                 # Protección de rutas
│   ├── interceptors/           # Interceptores HTTP
│   ├── models/                 # Interfaces TypeScript
│   └── services/               # Servicios de API
├── environments/                # Configuración por entorno
└── styles.css                  # Estilos globales con Bootstrap
```

## 🔧 Configuración del Backend

La aplicación está configurada para comunicarse con un backend en `http://localhost:3000`. 

**Endpoints esperados:**
- `POST /api/auth/login` - Autenticación
- `POST /api/auth/register` - Registro de usuarios
- `GET /api/customers` - Listar clientes
- `POST /api/customers` - Crear cliente
- `PUT /api/customers/:id` - Actualizar cliente
- `DELETE /api/customers/:id` - Eliminar cliente
- `GET /api/devices` - Listar dispositivos
- `POST /api/devices` - Crear dispositivo
- `PUT /api/devices/:id` - Actualizar dispositivo
- `DELETE /api/devices/:id` - Eliminar dispositivo
- `GET /api/repairs` - Listar reparaciones
- `POST /api/repairs` - Crear reparación
- `PUT /api/repairs/:id` - Actualizar reparación
- `DELETE /api/repairs/:id` - Eliminar reparación

## 👥 Roles de Usuario

- **Usuario Regular**: Acceso a dashboard, clientes, dispositivos y reparaciones
- **Administrador**: Acceso completo + registro de nuevos usuarios

## 🎨 UI/UX

- **Diseño limpio y profesional** con Bootstrap 5
- **Interfaz responsiva** que funciona en todos los dispositivos
- **Componentes estándar** de Bootstrap para consistencia
- **Iconografía clara** con Bootstrap Icons
- **Formularios intuitivos** con validación en tiempo real

## 🔒 Seguridad

- **Autenticación JWT** para sesiones seguras
- **Guards de ruta** para proteger páginas
- **Interceptores HTTP** para manejo automático de tokens
- **Validación de formularios** en frontend y backend
- **Manejo de errores** elegante y informativo

## 📱 Responsividad

La aplicación está completamente optimizada para:
- **Desktop** (≥1200px)
- **Tablet** (≥768px)
- **Mobile** (<768px)

## 🚀 Despliegue

1. **Construir para producción:**
   ```bash
   npm run build
   ```

2. **Los archivos se generan en:**
   ```
   dist/prueba-innpactia/
   ```

3. **Desplegar en cualquier servidor web estático**

## 🧪 Testing

```bash
# Ejecutar tests unitarios
npm test

# Ejecutar tests con coverage
npm run test:coverage
```

## 📝 Notas de Desarrollo

- **Componentes standalone** de Angular 17
- **Lazy loading** para optimización de rendimiento
- **Servicios inyectables** para lógica de negocio
- **Interfaces TypeScript** para type safety
- **Manejo de estado** con RxJS Observables

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas:
- Crear un issue en el repositorio
- Contactar al equipo de desarrollo

---

**Desarrollado con ❤️ para optimizar la gestión de empresas de reparación de dispositivos móviles**
