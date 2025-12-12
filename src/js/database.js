// Explicitly attach to window ensures it is available globally
window.initialData = {
    "metadata": {
        "version": "1.0.0",
        "lastUpdated": "2024-12-11T12:00:00.000Z",
        "totalLinks": 15,
        "totalCategories": 6
    },
    "categories": [
        {
            "id": "cat-001",
            "name": "Desarrollo Web",
            "slug": "desarrollo-web",
            "description": "Recursos y herramientas para desarrollo web frontend y backend",
            "color": "#3B82F6",
            "icon": "🌐",
            "order": 1,
            "isActive": true,
            "createdAt": "2024-12-01T10:00:00.000Z",
            "updatedAt": "2024-12-01T10:00:00.000Z"
        },
        {
            "id": "cat-002",
            "name": "Herramientas",
            "slug": "herramientas",
            "description": "Herramientas útiles para desarrolladores y productividad",
            "color": "#10B981",
            "icon": "🔧",
            "order": 2,
            "isActive": true,
            "createdAt": "2024-12-01T10:00:00.000Z",
            "updatedAt": "2024-12-01T10:00:00.000Z"
        },
        {
            "id": "cat-003",
            "name": "Documentación",
            "slug": "documentacion",
            "description": "Documentación oficial, tutoriales y referencias técnicas",
            "color": "#F59E0B",
            "icon": "📚",
            "order": 3,
            "isActive": true,
            "createdAt": "2024-12-01T10:00:00.000Z",
            "updatedAt": "2024-12-01T10:00:00.000Z"
        },
        {
            "id": "cat-004",
            "name": "Diseño",
            "slug": "diseno",
            "description": "Recursos de diseño UI/UX, iconos y assets",
            "color": "#EC4899",
            "icon": "🎨",
            "order": 4,
            "isActive": true,
            "createdAt": "2024-12-01T10:00:00.000Z",
            "updatedAt": "2024-12-01T10:00:00.000Z"
        },
        {
            "id": "cat-005",
            "name": "Aprendizaje",
            "slug": "aprendizaje",
            "description": "Plataformas de cursos, tutoriales y formación",
            "color": "#8B5CF6",
            "icon": "🎓",
            "order": 5,
            "isActive": true,
            "createdAt": "2024-12-01T10:00:00.000Z",
            "updatedAt": "2024-12-01T10:00:00.000Z"
        },
        {
            "id": "cat-006",
            "name": "APIs y Servicios",
            "slug": "apis-servicios",
            "description": "APIs públicas, servicios cloud y backends",
            "color": "#EF4444",
            "icon": "⚡",
            "order": 6,
            "isActive": true,
            "createdAt": "2024-12-01T10:00:00.000Z",
            "updatedAt": "2024-12-01T10:00:00.000Z"
        }
    ],
    "links": [
        {
            "id": "link-001",
            "url": "https://github.com",
            "title": "GitHub",
            "description": "Plataforma de desarrollo colaborativo y control de versiones con Git",
            "categoryIds": [
                "cat-001",
                "cat-002"
            ],
            "favicon": "https://github.githubassets.com/favicons/favicon.svg",
            "tags": [
                "git",
                "código",
                "repositorios",
                "open-source"
            ],
            "clicks": 245,
            "isFeatured": true,
            "isActive": true,
            "createdAt": "2024-12-01T10:30:00.000Z",
            "updatedAt": "2024-12-01T10:30:00.000Z"
        },
        {
            "id": "link-002",
            "url": "https://developer.mozilla.org",
            "title": "MDN Web Docs",
            "description": "Documentación completa y actualizada para desarrolladores web: HTML, CSS, JavaScript y APIs",
            "categoryIds": [
                "cat-001",
                "cat-003"
            ],
            "favicon": "https://developer.mozilla.org/favicon-48x48.png",
            "tags": [
                "html",
                "css",
                "javascript",
                "referencia",
                "web"
            ],
            "clicks": 312,
            "isFeatured": true,
            "isActive": true,
            "createdAt": "2024-12-01T10:35:00.000Z",
            "updatedAt": "2024-12-01T10:35:00.000Z"
        },
        {
            "id": "link-003",
            "url": "https://figma.com",
            "title": "Figma",
            "description": "Herramienta de diseño colaborativo en la nube para interfaces y prototipos",
            "categoryIds": [
                "cat-002",
                "cat-004"
            ],
            "favicon": "https://static.figma.com/app/icon/1/favicon.png",
            "tags": [
                "diseño",
                "ui",
                "ux",
                "prototipado",
                "colaboración"
            ],
            "clicks": 178,
            "isFeatured": true,
            "isActive": true,
            "createdAt": "2024-12-01T10:40:00.000Z",
            "updatedAt": "2024-12-01T10:40:00.000Z"
        },
        {
            "id": "link-004",
            "url": "https://stackoverflow.com",
            "title": "Stack Overflow",
            "description": "Comunidad de preguntas y respuestas para programadores",
            "categoryIds": [
                "cat-001",
                "cat-005"
            ],
            "favicon": "https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico",
            "tags": [
                "programación",
                "comunidad",
                "preguntas",
                "soluciones"
            ],
            "clicks": 456,
            "isFeatured": true,
            "isActive": true,
            "createdAt": "2024-12-01T10:45:00.000Z",
            "updatedAt": "2024-12-01T10:45:00.000Z"
        },
        {
            "id": "link-005",
            "url": "https://codepen.io",
            "title": "CodePen",
            "description": "Editor de código online para HTML, CSS y JavaScript con vista previa en tiempo real",
            "categoryIds": [
                "cat-001",
                "cat-002"
            ],
            "favicon": "https://cpwebassets.codepen.io/assets/favicon/favicon-aec34940fbc1a6e787974dcd360f2c6b63348d4b1f4e06c77743096d55480f33.ico",
            "tags": [
                "editor",
                "frontend",
                "playground",
                "demos"
            ],
            "clicks": 134,
            "isFeatured": false,
            "isActive": true,
            "createdAt": "2024-12-01T10:50:00.000Z",
            "updatedAt": "2024-12-01T10:50:00.000Z"
        },
        {
            "id": "link-006",
            "url": "https://tailwindcss.com",
            "title": "Tailwind CSS",
            "description": "Framework CSS utility-first para crear diseños personalizados rápidamente",
            "categoryIds": [
                "cat-001",
                "cat-003"
            ],
            "favicon": "https://tailwindcss.com/favicons/favicon.ico",
            "tags": [
                "css",
                "framework",
                "utilidades",
                "responsive"
            ],
            "clicks": 267,
            "isFeatured": true,
            "isActive": true,
            "createdAt": "2024-12-01T10:55:00.000Z",
            "updatedAt": "2024-12-01T10:55:00.000Z"
        },
        {
            "id": "link-007",
            "url": "https://vercel.com",
            "title": "Vercel",
            "description": "Plataforma de despliegue y hosting para aplicaciones frontend y serverless",
            "categoryIds": [
                "cat-002",
                "cat-006"
            ],
            "favicon": "https://vercel.com/favicon.ico",
            "tags": [
                "hosting",
                "deploy",
                "serverless",
                "nextjs"
            ],
            "clicks": 189,
            "isFeatured": false,
            "isActive": true,
            "createdAt": "2024-12-01T11:00:00.000Z",
            "updatedAt": "2024-12-01T11:00:00.000Z"
        },
        {
            "id": "link-008",
            "url": "https://www.freecodecamp.org",
            "title": "freeCodeCamp",
            "description": "Plataforma gratuita para aprender programación web con certificaciones",
            "categoryIds": [
                "cat-005",
                "cat-001"
            ],
            "favicon": "https://www.freecodecamp.org/favicon.ico",
            "tags": [
                "cursos",
                "gratis",
                "certificaciones",
                "programación"
            ],
            "clicks": 298,
            "isFeatured": true,
            "isActive": true,
            "createdAt": "2024-12-01T11:05:00.000Z",
            "updatedAt": "2024-12-01T11:05:00.000Z"
        },
        {
            "id": "link-009",
            "url": "https://dribbble.com",
            "title": "Dribbble",
            "description": "Comunidad de diseñadores para compartir y descubrir trabajos creativos",
            "categoryIds": [
                "cat-004"
            ],
            "favicon": "https://cdn.dribbble.com/assets/favicon-b38525134603b9513174ec887944bde1a869eb6cd414f4c1a082030c6a366f7f.ico",
            "tags": [
                "diseño",
                "inspiración",
                "portfolio",
                "creatividad"
            ],
            "clicks": 156,
            "isFeatured": false,
            "isActive": true,
            "createdAt": "2024-12-01T11:10:00.000Z",
            "updatedAt": "2024-12-01T11:10:00.000Z"
        },
        {
            "id": "link-010",
            "url": "https://www.postman.com",
            "title": "Postman",
            "description": "Plataforma para desarrollo y testing de APIs",
            "categoryIds": [
                "cat-002",
                "cat-006"
            ],
            "favicon": "https://www.postman.com/favicon.ico",
            "tags": [
                "api",
                "testing",
                "desarrollo",
                "rest"
            ],
            "clicks": 223,
            "isFeatured": false,
            "isActive": true,
            "createdAt": "2024-12-01T11:15:00.000Z",
            "updatedAt": "2024-12-01T11:15:00.000Z"
        },
        {
            "id": "link-011",
            "url": "https://react.dev",
            "title": "React",
            "description": "Documentación oficial de React, la biblioteca de JavaScript para construir interfaces de usuario",
            "categoryIds": [
                "cat-001",
                "cat-003"
            ],
            "favicon": "https://react.dev/favicon.ico",
            "tags": [
                "react",
                "javascript",
                "frontend",
                "componentes"
            ],
            "clicks": 345,
            "isFeatured": true,
            "isActive": true,
            "createdAt": "2024-12-01T11:20:00.000Z",
            "updatedAt": "2024-12-01T11:20:00.000Z"
        },
        {
            "id": "link-012",
            "url": "https://fonts.google.com",
            "title": "Google Fonts",
            "description": "Biblioteca de fuentes web gratuitas y de código abierto",
            "categoryIds": [
                "cat-004",
                "cat-001"
            ],
            "favicon": "https://www.gstatic.com/images/branding/product/1x/google_fonts_64dp.png",
            "tags": [
                "fuentes",
                "tipografía",
                "web",
                "gratis"
            ],
            "clicks": 198,
            "isFeatured": false,
            "isActive": true,
            "createdAt": "2024-12-01T11:25:00.000Z",
            "updatedAt": "2024-12-01T11:25:00.000Z"
        },
        {
            "id": "link-013",
            "url": "https://www.udemy.com",
            "title": "Udemy",
            "description": "Plataforma de cursos online con amplio catálogo de tecnología y programación",
            "categoryIds": [
                "cat-005"
            ],
            "favicon": "https://www.udemy.com/staticx/udemy/images/v7/favicon.ico",
            "tags": [
                "cursos",
                "online",
                "certificados",
                "tecnología"
            ],
            "clicks": 276,
            "isFeatured": false,
            "isActive": true,
            "createdAt": "2024-12-01T11:30:00.000Z",
            "updatedAt": "2024-12-01T11:30:00.000Z"
        },
        {
            "id": "link-014",
            "url": "https://jsonplaceholder.typicode.com",
            "title": "JSONPlaceholder",
            "description": "API REST fake gratuita para testing y prototipado",
            "categoryIds": [
                "cat-006",
                "cat-002"
            ],
            "favicon": "https://jsonplaceholder.typicode.com/favicon.ico",
            "tags": [
                "api",
                "mock",
                "testing",
                "json",
                "rest"
            ],
            "clicks": 167,
            "isFeatured": false,
            "isActive": true,
            "createdAt": "2024-12-01T11:35:00.000Z",
            "updatedAt": "2024-12-01T11:35:00.000Z"
        },
        {
            "id": "link-015",
            "url": "https://iconify.design",
            "title": "Iconify",
            "description": "Framework de iconos unificado con más de 150,000 iconos de código abierto",
            "categoryIds": [
                "cat-004",
                "cat-001"
            ],
            "favicon": "https://iconify.design/favicon.ico",
            "tags": [
                "iconos",
                "svg",
                "diseño",
                "componentes"
            ],
            "clicks": 145,
            "isFeatured": false,
            "isActive": true,
            "createdAt": "2024-12-01T11:40:00.000Z",
            "updatedAt": "2024-12-01T11:40:00.000Z"
        }
    ]
};
