# Directorio de Enlaces Web

## Descripción del Proyecto

Este proyecto es un **directorio de enlaces/URLs** organizado por categorías. Permite a los visitantes registrar nuevas URLs seleccionando las categorías correspondientes. Todas las URLs registradas se abren en una nueva pestaña del navegador.

## Características Principales

- 📁 **Organización por categorías**: Los enlaces están clasificados en diferentes categorías para facilitar la navegación
- ➕ **Registro de URLs**: Los visitantes pueden agregar nuevas URLs al directorio
- 🏷️ **Selección de categorías**: Al registrar una URL, el usuario puede seleccionar una o más categorías
- 🔗 **Apertura en nueva pestaña**: Todos los enlaces se abren en una nueva pestaña (`target="_blank"`)
- 💾 **Base de datos JSON**: Se utiliza un archivo JSON como almacenamiento de datos en lugar de una base de datos tradicional

## Estructura del Proyecto

```
proyecto_2/
├── docs/
│   ├── README.md                 # Este archivo
│   ├── ARQUITECTURA.md           # Documentación de arquitectura
│   ├── API.md                    # Documentación de la API/CRUD
│   └── MODELO_DATOS.md           # Estructura del modelo de datos
├── data/
│   └── database.json             # Base de datos JSON
├── src/
│   ├── index.html                # Página principal
│   ├── css/
│   │   └── styles.css            # Estilos
│   └── js/
│       ├── app.js                # Lógica principal
│       ├── crud.js               # Operaciones CRUD
│       └── categories.js         # Gestión de categorías
└── mock/
    └── initial-data.json         # Datos iniciales de prueba
```

## Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Almacenamiento**: JSON (archivo local)
- **Sin dependencias externas**: Proyecto ligero y portable

## Instalación y Uso

1. Clonar o descargar el proyecto
2. Abrir `src/index.html` en un navegador web
3. ¡Listo para usar!

## Funcionalidades CRUD

| Operación | Descripción |
|-----------|-------------|
| **Create** | Agregar nuevas URLs con sus categorías |
| **Read** | Listar y filtrar URLs por categoría |
| **Update** | Modificar URLs existentes y sus categorías |
| **Delete** | Eliminar URLs del directorio |

## Licencia

Este proyecto está bajo licencia MIT.
