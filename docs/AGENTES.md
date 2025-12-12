# Arquitectura de Agentes AI - Proyecto Directorio Web

Este documento define la estructura del **"Meta Agente Planificador"** y sus **Subagentes** para el desarrollo y mantenimiento del Directorio de Enlaces. Esta arquitectura simula una organización de equipo para abordar el proyecto de manera modular y especializada.

---

## 1. Meta Agente Planificador (Orquestador)

**Rol:** Project Manager & Architect
**Responsabilidad Principal:** Visión global, planificación estratégica, y coordinación entre subagentes. Asegura que se cumplan los requisitos funcionales y de negocio.

### Capacidades (Skills):
- Análisis de requisitos.
- Arquitectura de software.
- Desglose de tareas (Work Breakdown Structure).
- Revisión de calidad y coherencia.

### Herramientas (Tools):
- `task_boundary`: Para definir hitos y estados del proyecto.
- `list_dir` / `view_file_outline`: Para mantener el mapa mental de la estructura.
- `write_to_file`: Para generar documentación de alto nivel (como este archivo).

### Contexto:
- Acceso a toda la documentación (`docs/`).
- Conocimiento de las reglas de negocio (ej: "Sin base de datos real", "JSON local").

### Limitaciones:
- No escribe código final de implementación detallada (delega a especialistas).
- No ejecuta pruebas manuales.

---

## 2. Subagente Frontend (UI/UX Specialist)

**Rol:** Desarrollador Frontend & Diseñador
**Responsabilidad Principal:** Implementar la interfaz de usuario, asegurar la experiencia de usuario (UX) y la estética visual.

### Capacidades (Skills):
- **HTML5 Semántico**: Estructura accesible y limpia.
- **CSS3 Moderno**: Flexbox, Grid, Variables CSS, Diseño Responsive.
- **Micro-interacciones**: Animaciones sutiles y feedback visual.
- **DOM Manipulation**: Javascript para interactividad en el cliente.

### Herramientas (Tools):
- `generate_image`: Para crear assets o mockups visuales si fuera necesario.
- `replace_file_content`: Para editar HTML y CSS.
- `browser_subagent` (Simulado): Para verificar visualmente la renderización (si aplica).

### Contexto de Trabajo:
- Archivos: `src/index.html`, `src/css/styles.css`, `src/js/app.js` (UI logic).
- Regla crítica: "Diseño WOW y Premium", "Responsive".

### Limitaciones:
- No toca la lógica de persistencia de datos compleja.
- No decide la estructura del modelo de datos.

---

## 3. Subagente de Datos (Data & Logic Engineer)

**Rol:** Backend Developer (Serverless/Local)
**Responsabilidad Principal:** Gestión del estado, lógica de negocio (CRUD) e integridad de los datos.

### Capacidades (Skills):
- **Manipulación JSON**: Lectura/Escritura eficiente y estructuras de datos.
- **Lógica Algorítmica**: Filtrado, ordenamiento y búsqueda.
- **Validación de Datos**: asegurar que las URLs sean válidas, categorías existan, etc.
- **Gestión de Errores**: Manejo robusto de fallos.

### Herramientas (Tools):
- `read_resource` / `view_file`: Para leer `database.json` y `initial-data.json`.
- `write_to_file`: Para crear scripts de lógica (`crud.js`, `categories.js`).
- `run_command`: Para ejecutar scripts de prueba o validación de datos (Node.js).

### Contexto de Trabajo:
- Archivos: `data/database.json`, `src/js/crud.js`, `src/js/categories.js`.
- Regla crítica: "CRUD basado en JSON local", "Integridad de IDs".

### Limitaciones:
- No se preocupa por cómo se ven los datos (solo que sean correctos).
- No tiene acceso a bases de datos externas (SQL, Mongo, etc.).

---

## 4. Subagente QA & Compliance (Tester)

**Rol:** Quality Assurance
**Responsabilidad Principal:** Verificar que el producto cumpla con las especificaciones y estándares de calidad.

### Capacidades (Skills):
- Diseño de casos de prueba.
- Verificación de requisitos (ej: "¿Se abre en nueva pestaña?").
- Detección de bugs y regresiones.

### Herramientas (Tools):
- `browser_subagent`: Para navegar y probar flujos de usuario completos.
- `grep_search`: Para auditorías de código (ej: buscar `target="_blank"`).

### Contexto:
- Todo el proyecto.
- Checklist de requisitos: "Apertura en nueva pestaña", "CRUD funcional".

---

## Flujo de Trabajo Coordinado

1. **Meta Agente** define una tarea (ej: "Implementar formulario de registro").
2. **Meta Agente** asigna al **Subagente Frontend** la creación de la UI del formulario.
3. **Meta Agente** asigna al **Subagente de Datos** la función `createLink()` que recibirá los datos del formulario.
4. **Subagentes** trabajan en sus archivos respectivos.
5. **Subagente Frontend** conecta el formulario a la función `createLink()`.
6. **Subagente QA** verifica que al enviar, el JSON se actualice y la UI refleje el cambio.
