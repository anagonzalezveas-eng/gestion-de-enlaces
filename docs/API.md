# Documentación de la API / CRUD

## Descripción General

Esta documentación describe las operaciones CRUD (Create, Read, Update, Delete) disponibles para gestionar los enlaces y categorías del directorio. Todas las operaciones se realizan sobre el archivo `database.json`.

---

## Módulo: Links (crud.js)

### createLink(linkData)

Crea un nuevo enlace en el directorio.

**Parámetros:**
```javascript
{
  url: string,          // URL del enlace (requerido)
  title: string,        // Título descriptivo (requerido)
  description: string,  // Descripción opcional
  categoryIds: array,   // Array de IDs de categorías (requerido, mínimo 1)
  favicon: string       // URL del favicon (opcional, se auto-genera)
}
```

**Retorno:**
```javascript
{
  success: boolean,
  data: {
    id: string,         // ID único generado
    url: string,
    title: string,
    description: string,
    categoryIds: array,
    favicon: string,
    createdAt: string,  // Fecha ISO de creación
    updatedAt: string   // Fecha ISO de última actualización
  },
  message: string
}
```

**Ejemplo de uso:**
```javascript
const newLink = await createLink({
  url: 'https://github.com',
  title: 'GitHub',
  description: 'Plataforma de desarrollo colaborativo',
  categoryIds: ['cat-1', 'cat-3']
});
```

**Errores posibles:**
| Código | Mensaje |
|--------|---------|
| `INVALID_URL` | La URL proporcionada no es válida |
| `MISSING_TITLE` | El título es requerido |
| `NO_CATEGORIES` | Debe seleccionar al menos una categoría |
| `DUPLICATE_URL` | Esta URL ya existe en el directorio |

---

### readLinks(filters)

Obtiene enlaces del directorio con filtros opcionales.

**Parámetros:**
```javascript
{
  categoryId: string,   // Filtrar por categoría (opcional)
  search: string,       // Búsqueda en título/descripción (opcional)
  sortBy: string,       // Campo para ordenar: 'title', 'createdAt', 'updatedAt'
  sortOrder: string,    // 'asc' o 'desc' (default: 'desc')
  limit: number,        // Límite de resultados (opcional)
  offset: number        // Desplazamiento para paginación (opcional)
}
```

**Retorno:**
```javascript
{
  success: boolean,
  data: [
    {
      id: string,
      url: string,
      title: string,
      description: string,
      categoryIds: array,
      categories: array,  // Objetos de categoría expandidos
      favicon: string,
      createdAt: string,
      updatedAt: string
    }
  ],
  total: number,        // Total de resultados sin paginación
  message: string
}
```

**Ejemplo de uso:**
```javascript
// Obtener todos los enlaces
const allLinks = await readLinks();

// Filtrar por categoría
const techLinks = await readLinks({ categoryId: 'cat-1' });

// Búsqueda con paginación
const searchResults = await readLinks({
  search: 'desarrollo',
  limit: 10,
  offset: 0
});
```

---

### readLinkById(id)

Obtiene un enlace específico por su ID.

**Parámetros:**
```javascript
id: string  // ID del enlace
```

**Retorno:**
```javascript
{
  success: boolean,
  data: {
    id: string,
    url: string,
    title: string,
    description: string,
    categoryIds: array,
    categories: array,
    favicon: string,
    createdAt: string,
    updatedAt: string
  },
  message: string
}
```

**Errores posibles:**
| Código | Mensaje |
|--------|---------|
| `NOT_FOUND` | Enlace no encontrado |

---

### updateLink(id, newData)

Actualiza un enlace existente.

**Parámetros:**
```javascript
id: string,     // ID del enlace a actualizar
newData: {
  url: string,          // Nueva URL (opcional)
  title: string,        // Nuevo título (opcional)
  description: string,  // Nueva descripción (opcional)
  categoryIds: array    // Nuevas categorías (opcional)
}
```

**Retorno:**
```javascript
{
  success: boolean,
  data: {
    // Objeto del enlace actualizado
  },
  message: string
}
```

**Ejemplo de uso:**
```javascript
const updated = await updateLink('link-123', {
  title: 'Nuevo título',
  categoryIds: ['cat-1', 'cat-2']
});
```

**Errores posibles:**
| Código | Mensaje |
|--------|---------|
| `NOT_FOUND` | Enlace no encontrado |
| `INVALID_URL` | La nueva URL no es válida |
| `DUPLICATE_URL` | La nueva URL ya existe en otro enlace |

---

### deleteLink(id)

Elimina un enlace del directorio.

**Parámetros:**
```javascript
id: string  // ID del enlace a eliminar
```

**Retorno:**
```javascript
{
  success: boolean,
  data: {
    id: string,
    deletedAt: string
  },
  message: string
}
```

**Ejemplo de uso:**
```javascript
const deleted = await deleteLink('link-123');
```

**Errores posibles:**
| Código | Mensaje |
|--------|---------|
| `NOT_FOUND` | Enlace no encontrado |

---

## Módulo: Categories (categories.js)

### getCategories()

Obtiene todas las categorías disponibles.

**Parámetros:** Ninguno

**Retorno:**
```javascript
{
  success: boolean,
  data: [
    {
      id: string,
      name: string,
      slug: string,
      color: string,
      icon: string,
      linksCount: number  // Cantidad de enlaces en esta categoría
    }
  ],
  message: string
}
```

---

### getCategoryById(id)

Obtiene una categoría específica por su ID.

**Parámetros:**
```javascript
id: string  // ID de la categoría
```

**Retorno:**
```javascript
{
  success: boolean,
  data: {
    id: string,
    name: string,
    slug: string,
    color: string,
    icon: string,
    linksCount: number
  },
  message: string
}
```

---

### createCategory(categoryData)

Crea una nueva categoría.

**Parámetros:**
```javascript
{
  name: string,   // Nombre de la categoría (requerido)
  color: string,  // Color en formato hex (opcional, default: '#6B7280')
  icon: string    // Emoji o clase de icono (opcional)
}
```

**Retorno:**
```javascript
{
  success: boolean,
  data: {
    id: string,
    name: string,
    slug: string,     // Generado automáticamente desde el nombre
    color: string,
    icon: string,
    createdAt: string
  },
  message: string
}
```

**Errores posibles:**
| Código | Mensaje |
|--------|---------|
| `MISSING_NAME` | El nombre de la categoría es requerido |
| `DUPLICATE_NAME` | Ya existe una categoría con este nombre |

---

### updateCategory(id, newData)

Actualiza una categoría existente.

**Parámetros:**
```javascript
id: string,
newData: {
  name: string,   // Nuevo nombre (opcional)
  color: string,  // Nuevo color (opcional)
  icon: string    // Nuevo icono (opcional)
}
```

**Retorno:**
```javascript
{
  success: boolean,
  data: {
    // Objeto de categoría actualizado
  },
  message: string
}
```

---

### deleteCategory(id)

Elimina una categoría.

**Parámetros:**
```javascript
id: string  // ID de la categoría a eliminar
```

**Retorno:**
```javascript
{
  success: boolean,
  data: {
    id: string,
    deletedAt: string,
    affectedLinks: number  // Enlaces que tenían esta categoría
  },
  message: string
}
```

**Nota:** Al eliminar una categoría, se elimina la referencia de todos los enlaces que la contenían.

---

## Funciones Auxiliares

### validateUrl(url)

Valida si una URL tiene formato correcto.

```javascript
const isValid = validateUrl('https://example.com');
// Retorna: true o false
```

### generateId(prefix)

Genera un ID único con prefijo opcional.

```javascript
const linkId = generateId('link');
// Retorna: 'link-a1b2c3d4'

const catId = generateId('cat');
// Retorna: 'cat-e5f6g7h8'
```

### slugify(text)

Convierte texto a formato slug.

```javascript
const slug = slugify('Desarrollo Web');
// Retorna: 'desarrollo-web'
```

---

## Códigos de Estado

| Código | Descripción |
|--------|-------------|
| `SUCCESS` | Operación completada exitosamente |
| `NOT_FOUND` | Recurso no encontrado |
| `VALIDATION_ERROR` | Error de validación de datos |
| `DUPLICATE_ERROR` | El recurso ya existe |
| `INTERNAL_ERROR` | Error interno del sistema |
