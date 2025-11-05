# Inmobiliarias Frontend

Una aplicación frontend desarrollada con Next.js que implementa Clean Architecture para conectar con un backend .NET y mostrar inmobiliarias con sus respectivas imágenes.

## 🏗️ Arquitectura

El proyecto sigue los principios de Clean Architecture organizados en las siguientes capas:

```
src/
├── domain/              # Capa de dominio (entidades e interfaces)
│   ├── entities/        # Entidades del negocio
│   └── repositories/    # Interfaces de repositorios
├── application/         # Capa de aplicación (casos de uso)
│   └── use-cases/       # Casos de uso del negocio
├── infrastructure/      # Capa de infraestructura (implementaciones)
│   ├── repositories/    # Implementaciones de repositorios
│   └── services/        # Servicios HTTP y externos
├── presentation/        # Capa de presentación (UI)
│   ├── components/      # Componentes React
│   └── hooks/           # Hooks personalizados
└── shared/              # Código compartido
    ├── config.ts        # Configuración de la aplicación
    ├── dependencies.ts  # Inyección de dependencias
    └── types/           # Tipos compartidos
```

## 🚀 Configuración

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Backend .NET corriendo

### Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env.local
   ```

3. **Editar `.env.local` con la URL de tu backend .NET:**
   ```bash
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5249  # Cambia por la URL de tu backend
   NEXT_PUBLIC_API_TIMEOUT=10000
   ```

4. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

## 🎯 **Endpoints que tu backend debe exponer:**

```
GET    http://localhost:5249/api/properties          # Inmobiliarias activas (por defecto)
GET    http://localhost:5249/api/properties/{id}
GET    http://localhost:5249/api/properties/search?name=
POST   http://localhost:5249/api/properties
PUT    http://localhost:5249/api/properties/{id}
DELETE http://localhost:5249/api/properties/{id}
```
### Modelo de datos esperado

El backend devuelve la siguiente estructura:

```json
[
  {
    "idProperty": 1,
    "name": "Apartamento Moderno Zona Rosa",
    "address": "Carrera 13 #93-15, Zona Rosa, Bogotá",
    "price": 450000000,
    "codeInternal": "ZR-APT-001",
    "year": 2022,
    "idOwner": 1,
    "owner": null,
    "propertyImages": [],
    "propertyTraces": []
  }
]
```

**Mapeo de campos:**
- `idProperty` → `id` (convertido a string)
- `name` → `nombre`
- `address` → `direccion`
- `codeInternal` + `year` + `price` → `descripcion`
- `mainImage.file` → `logo` (imagen principal)
- `propertyImages` → `imagenes` (array de URLs, solo las habilitadas)
- `year` → `fechaCreacion` (convertido a Date)
- Se asignan valores por defecto para campos faltantes

**Manejo de imágenes:**
- Soporta URLs completas (`https://cf.bstatic.com/...`)
- Soporta rutas relativas (se les agrega `http://localhost:5249`)
- Filtra solo imágenes con `enabled: true`
```

### CORS Configuration

Asegúrate de configurar CORS en tu backend .NET para permitir las peticiones desde el frontend:

```csharp
// En Program.cs o Startup.cs
app.UseCors(policy => 
    policy.WithOrigins("http://localhost:3000", "http://localhost:3001")
          .AllowAnyMethod()
          .AllowAnyHeader());
```

## 📱 Funcionalidades

- ✅ **Listado de inmobiliarias:** Muestra todas las inmobiliarias activas
- ✅ **Búsqueda en tiempo real:** Busca inmobiliarias por nombre
- ✅ **Interfaz responsive:** Diseño adaptativo para móviles y desktop
- ✅ **Manejo de estados:** Loading, error y estados vacíos
- ✅ **Imágenes optimizadas:** Uso de Next.js Image para mejor rendimiento
- ✅ **Componentes reutilizables:** Arquitectura modular y escalable

## 🛠️ Tecnologías

- **Frontend:** Next.js 14, React 18, TypeScript
- **Estilos:** TailwindCSS 4
- **Arquitectura:** Clean Architecture
- **Estado y Peticiones:** TanStack Query (React Query) v5
- **HTTP Client:** Fetch API nativo
- **Optimización:** Next.js Image, Code Splitting

## 🔄 TanStack Query Integration

El proyecto utiliza TanStack Query para el manejo eficiente de peticiones HTTP con las siguientes características:

### **Configuración**
- **Cache automático** con 5 minutos de `staleTime` para listados
- **Invalidación inteligente** de cache al mutar datos
- **Retry automático** con lógica personalizada (no reintenta 404/403)
- **DevTools** habilitado en desarrollo
- **Background refetch** deshabilitado por defecto

### **Hooks Disponibles**

```typescript
// Consultas (Queries)
useInmobiliarias()                    // Todas las inmobiliarias
useActiveInmobiliarias()              // Solo activas
useInmobiliaria(id)                   // Por ID
useSearchInmobiliarias(query)         // Búsqueda por nombre
useInmobiliariasWithSearch(query)     // Hook combinado con búsqueda

// Mutaciones (Mutations)  
useCreateInmobiliaria()               // Crear nueva
useUpdateInmobiliaria()               // Actualizar existente
useDeleteInmobiliaria()               // Eliminar
```

### **Query Keys Structure**
```typescript
inmobiliariaKeys = {
  all: ['inmobiliarias']
  lists: ['inmobiliarias', 'list']
  active: ['inmobiliarias', 'active']
  detail: (id) => ['inmobiliarias', 'detail', id]
  search: (query) => ['inmobiliarias', 'search', { query }]
}
```

### **Beneficios de TanStack Query**
- ✅ **Cache inteligente:** Evita peticiones innecesarias
- ✅ **Synchronización automática:** Mantiene datos actualizados
- ✅ **Estados optimistas:** UI responsive durante mutaciones
- ✅ **Background updates:** Actualiza datos en segundo plano  
- ✅ **Error handling:** Manejo robusto de errores
- ✅ **DevTools:** Debugging y monitoring en desarrollo

## 📝 Scripts Disponibles

```bash
npm run dev        # Ejecutar en modo desarrollo
npm run build      # Construir para producción  
npm run start      # Ejecutar en modo producción
npm run lint       # Ejecutar linter
```

## 🔍 Estructura de Componentes

### InmobiliariaCard
Componente individual que muestra la información de una inmobiliaria con su imagen, datos de contacto y estado.

### InmobiliariaGrid
Grid responsivo que muestra múltiples tarjetas de inmobiliarias con estados de carga y error.

### SearchBar
Barra de búsqueda con funcionalidad en tiempo real y indicadores visuales.

## 🎯 Próximas Mejoras

- [ ] Página de detalle individual de inmobiliaria
- [ ] Filtros avanzados (por ubicación, servicios, etc.)
- [ ] Paginación para grandes volúmenes de datos
- [ ] Autenticación y gestión de usuarios
- [ ] Modo oscuro/claro
- [ ] PWA (Progressive Web App)
- [ ] Tests unitarios e integración

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.
