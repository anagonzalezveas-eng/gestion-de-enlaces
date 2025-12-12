# Modelo de Datos

## Descripción General

El sistema utiliza un archivo JSON (`database.json`) como base de datos. Este documento describe la estructura de datos, relaciones entre entidades y validaciones aplicadas.

---

## Estructura del Archivo database.json

```json
{
  "metadata": {
    "version": "1.0.0",
    "lastUpdated": "2024-01-15T10:30:00.000Z",
    "totalLinks": 0,
    "totalCategories": 0
  },
  "categories": [],
  "links": []
}
```

---

## Entidades

### 1. Metadata

Información general sobre la base de datos.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `version` | string | Versión del esquema de datos |
| `lastUpdated` | string (ISO 8601) | Última actualización de la base de datos |
| `totalLinks` | number | Contador total de enlaces |
| `totalCategories` | number | Contador total de categorías |

---

### 2. Category (Categoría)

Representa una categoría para clasificar enlaces.

#### Esquema

```json
{
  "id": "cat-a1b2c3d4",
  "name": "Desarrollo Web",
  "slug": "desarrollo-web",
  "description": "Recursos para desarrollo web",
  "color": "#3B82F6",
  "icon": "🌐",
  "order": 1,
  "isActive": true,
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

#### Campos

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | string | Sí | Identificador único (auto-generado) |
| `name` | string | Sí | Nombre de la categoría (único) |
| `slug` | string | Sí | Versión URL-friendly del nombre (auto-generado) |
| `description` | string | No | Descripción de la categoría |
| `color` | string | No | Color en formato hexadecimal (default: `#6B7280`) |
| `icon` | string | No | Emoji o identificador de icono |
| `order` | number | No | Orden de visualización (default: 0) |
| `isActive` | boolean | No | Si la categoría está activa (default: true) |
| `createdAt` | string | Sí | Fecha de creación (ISO 8601) |
| `updatedAt` | string | Sí | Fecha de última actualización (ISO 8601) |

#### Validaciones

- `name`: Mínimo 2 caracteres, máximo 50 caracteres
- `name`: No puede contener caracteres especiales excepto espacios y guiones
- `color`: Debe ser un color hexadecimal válido (#RRGGBB o #RGB)
- `slug`: Generado automáticamente, solo letras minúsculas, números y guiones

---

### 3. Link (Enlace)

Representa una URL registrada en el directorio.

#### Esquema

```json
{
  "id": "link-e5f6g7h8",
  "url": "https://github.com",
  "title": "GitHub",
  "description": "Plataforma de desarrollo colaborativo y control de versiones",
  "categoryIds": ["cat-a1b2c3d4", "cat-i9j0k1l2"],
  "favicon": "https://github.com/favicon.ico",
  "image": "https://github.githubassets.com/images/modules/open_graph/github-mark.png",
  "tags": ["git", "código", "colaboración"],
  "clicks": 0,
  "isFeatured": false,
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

#### Campos

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | string | Sí | Identificador único (auto-generado) |
| `url` | string | Sí | URL del enlace (única) |
| `title` | string | Sí | Título descriptivo del enlace |
| `description` | string | No | Descripción detallada |
| `categoryIds` | array[string] | Sí | IDs de categorías asociadas (mínimo 1) |
| `favicon` | string | No | URL del favicon (auto-generado si no se proporciona) |
| `image` | string | No | URL de imagen de vista previa |
| `tags` | array[string] | No | Etiquetas adicionales para búsqueda |
| `clicks` | number | No | Contador de clics (default: 0) |
| `isFeatured` | boolean | No | Si es un enlace destacado (default: false) |
| `isActive` | boolean | No | Si el enlace está activo (default: true) |
| `createdAt` | string | Sí | Fecha de creación (ISO 8601) |
| `updatedAt` | string | Sí | Fecha de última actualización (ISO 8601) |

#### Validaciones

- `url`: Debe ser una URL válida (http:// o https://)
- `url`: Debe ser única en toda la base de datos
- `title`: Mínimo 3 caracteres, máximo 100 caracteres
- `description`: Máximo 500 caracteres
- `categoryIds`: Debe contener al menos 1 ID de categoría válido
- `categoryIds`: Todos los IDs deben existir en la colección de categorías
- `tags`: Máximo 10 tags, cada tag máximo 30 caracteres

---

## Relaciones

### Diagrama de Relaciones

```
┌─────────────────┐         ┌─────────────────┐
│    Category     │         │      Link       │
├─────────────────┤         ├─────────────────┤
│ id (PK)         │◄────────│ categoryIds[]   │
│ name            │   N:M   │ id (PK)         │
│ slug            │         │ url (UNIQUE)    │
│ color           │         │ title           │
│ icon            │         │ description     │
│ ...             │         │ ...             │
└─────────────────┘         └─────────────────┘
```

### Tipo de Relación

**Muchos a Muchos (N:M)**
- Un enlace puede pertenecer a múltiples categorías
- Una categoría puede contener múltiples enlaces
- La relación se implementa mediante el array `categoryIds` en cada enlace

---

## Índices Virtuales

Para optimizar las búsquedas, se recomienda mantener índices en memoria:

```javascript
// Índice por URL (para verificar duplicados)
const urlIndex = {
  "https://github.com": "link-e5f6g7h8",
  "https://stackoverflow.com": "link-m3n4o5p6"
};

// Índice por categoría (para filtrado rápido)
const categoryIndex = {
  "cat-a1b2c3d4": ["link-e5f6g7h8", "link-q7r8s9t0"],
  "cat-i9j0k1l2": ["link-e5f6g7h8", "link-u1v2w3x4"]
};

// Índice por slug de categoría
const slugIndex = {
  "desarrollo-web": "cat-a1b2c3d4",
  "herramientas": "cat-i9j0k1l2"
};
```

---

## Ejemplo Completo de database.json

```json
{
  "metadata": {
    "version": "1.0.0",
    "lastUpdated": "2024-01-15T12:00:00.000Z",
    "totalLinks": 3,
    "totalCategories": 4
  },
  "categories": [
    {
      "id": "cat-001",
      "name": "Desarrollo Web",
      "slug": "desarrollo-web",
      "description": "Recursos y herramientas para desarrollo web",
      "color": "#3B82F6",
      "icon": "🌐",
      "order": 1,
      "isActive": true,
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    },
    {
      "id": "cat-002",
      "name": "Herramientas",
      "slug": "herramientas",
      "description": "Herramientas útiles para desarrolladores",
      "color": "#10B981",
      "icon": "🔧",
      "order": 2,
      "isActive": true,
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    },
    {
      "id": "cat-003",
      "name": "Documentación",
      "slug": "documentacion",
      "description": "Documentación y referencias",
      "color": "#F59E0B",
      "icon": "📚",
      "order": 3,
      "isActive": true,
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    },
    {
      "id": "cat-004",
      "name": "Diseño",
      "slug": "diseno",
      "description": "Recursos de diseño UI/UX",
      "color": "#EC4899",
      "icon": "🎨",
      "order": 4,
      "isActive": true,
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "links": [
    {
      "id": "link-001",
      "url": "https://github.com",
      "title": "GitHub",
      "description": "Plataforma de desarrollo colaborativo",
      "categoryIds": ["cat-001", "cat-002"],
      "favicon": "https://github.com/favicon.ico",
      "tags": ["git", "código", "repositorios"],
      "clicks": 150,
      "isFeatured": true,
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "id": "link-002",
      "url": "https://developer.mozilla.org",
      "title": "MDN Web Docs",
      "description": "Documentación completa para desarrolladores web",
      "categoryIds": ["cat-001", "cat-003"],
      "favicon": "https://developer.mozilla.org/favicon.ico",
      "tags": ["html", "css", "javascript", "referencia"],
      "clicks": 200,
      "isFeatured": true,
      "isActive": true,
      "createdAt": "2024-01-15T10:35:00.000Z",
      "updatedAt": "2024-01-15T10:35:00.000Z"
    },
    {
      "id": "link-003",
      "url": "https://figma.com",
      "title": "Figma",
      "description": "Herramienta de diseño colaborativo",
      "categoryIds": ["cat-002", "cat-004"],
      "favicon": "https://figma.com/favicon.ico",
      "tags": ["diseño", "ui", "prototipado"],
      "clicks": 75,
      "isFeatured": false,
      "isActive": true,
      "createdAt": "2024-01-15T10:40:00.000Z",
      "updatedAt": "2024-01-15T10:40:00.000Z"
    }
  ]
}
```

---

## Migraciones

### Versión 1.0.0 (Inicial)
- Estructura base con categorías y enlaces
- Soporte para múltiples categorías por enlace
- Campos de auditoría (createdAt, updatedAt)

### Futuras Versiones
- v1.1.0: Agregar soporte para usuarios
- v1.2.0: Agregar sistema de votación/rating
- v1.3.0: Agregar comentarios en enlaces
