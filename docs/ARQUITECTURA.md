# Arquitectura del Sistema

## Visión General

El Directorio de Enlaces Web sigue una arquitectura **cliente-servidor simplificada**, donde el frontend maneja toda la lógica de presentación y las operaciones CRUD se realizan sobre un archivo JSON que actúa como base de datos.

## Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  index.html │  │  styles.css │  │     JavaScript      │  │
│  │  (Vista)    │  │  (Estilos)  │  │  ┌───────────────┐  │  │
│  └─────────────┘  └─────────────┘  │  │    app.js     │  │  │
│                                     │  │   (Principal) │  │  │
│                                     │  ├───────────────┤  │  │
│                                     │  │   crud.js     │  │  │
│                                     │  │ (Operaciones) │  │  │
│                                     │  ├───────────────┤  │  │
│                                     │  │ categories.js │  │  │
│                                     │  │  (Categorías) │  │  │
│                                     │  └───────────────┘  │  │
│                                     └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Lectura/Escritura
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     CAPA DE DATOS                            │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                   database.json                      │    │
│  │  ┌─────────────┐        ┌─────────────────────┐     │    │
│  │  │ categories  │        │       links         │     │    │
│  │  │   (Array)   │        │      (Array)        │     │    │
│  │  └─────────────┘        └─────────────────────┘     │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## Componentes del Sistema

### 1. Capa de Presentación (Frontend)

#### index.html
- Estructura HTML5 semántica
- Formulario para registro de URLs
- Lista de categorías con filtros
- Grid/Lista de enlaces registrados

#### styles.css
- Diseño responsive
- Sistema de grid para mostrar enlaces
- Estilos para formularios y botones
- Temas de colores para categorías

#### JavaScript Modules

**app.js** - Módulo Principal
- Inicialización de la aplicación
- Event listeners
- Coordinación entre módulos
- Renderizado de la interfaz

**crud.js** - Operaciones CRUD
- `createLink(linkData)` - Crear nuevo enlace
- `readLinks(filters)` - Leer enlaces con filtros opcionales
- `updateLink(id, newData)` - Actualizar enlace existente
- `deleteLink(id)` - Eliminar enlace

**categories.js** - Gestión de Categorías
- `getCategories()` - Obtener todas las categorías
- `createCategory(name)` - Crear nueva categoría
- `deleteCategory(id)` - Eliminar categoría
- `getCategoryById(id)` - Obtener categoría por ID

### 2. Capa de Datos

#### database.json
Archivo JSON que almacena:
- Array de categorías
- Array de enlaces con referencias a categorías

## Flujo de Datos

### Registro de Nueva URL

```
1. Usuario completa formulario
         │
         ▼
2. Validación de datos (app.js)
         │
         ▼
3. Llamada a createLink() (crud.js)
         │
         ▼
4. Escritura en database.json
         │
         ▼
5. Actualización de la vista
         │
         ▼
6. Confirmación al usuario
```

### Visualización de Enlaces

```
1. Carga de página / Selección de filtro
         │
         ▼
2. Llamada a readLinks(filters) (crud.js)
         │
         ▼
3. Lectura de database.json
         │
         ▼
4. Procesamiento y filtrado de datos
         │
         ▼
5. Renderizado en el DOM (app.js)
         │
         ▼
6. Enlaces con target="_blank"
```

## Patrones de Diseño Utilizados

### Module Pattern
Cada archivo JavaScript es un módulo independiente con responsabilidades específicas.

### Repository Pattern (Simplificado)
El archivo `crud.js` actúa como repositorio, abstrayendo las operaciones de datos.

### Observer Pattern (Eventos)
Uso de event listeners para reaccionar a acciones del usuario.

## Consideraciones de Seguridad

- **Validación de URLs**: Verificar formato válido antes de guardar
- **Sanitización de entrada**: Prevenir inyección de código malicioso
- **target="_blank" con rel="noopener"**: Prevenir vulnerabilidades de tabnabbing

## Escalabilidad

### Limitaciones Actuales
- Almacenamiento local en JSON
- Sin autenticación de usuarios
- Sin paginación (para grandes volúmenes)

### Mejoras Futuras Posibles
- Migración a base de datos real (SQLite, MongoDB)
- Implementación de API REST
- Sistema de usuarios y permisos
- Paginación y búsqueda avanzada
