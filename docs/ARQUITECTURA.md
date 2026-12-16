Arquitectura del Proyecto

Árbol del repositorio
```text
├── docs/                 # Documentación técnica y registro de uso de IA
├── public/               # Archivos estáticos públicos
├── src/                  # Código fuente de la aplicación
│   ├── components/       # Componentes de interfaz reutilizables (Navbar, MediaCard)
│   ├── pages/            # Pantallas principales de cada ruta (HomePage, CatalogPage, AboutPage)
│   ├── styles/           # Estilos y variables CSS globales (global.css)
│   ├── App.tsx           # Configuración global de navegación y rutas
│   └── main.tsx          # Punto de entrada de la aplicación
├── .env.example          # Plantilla pública de variables de entorno
├── .gitignore            # Exclusión de node_modules, dist y secretos (.env.local)
├── eslint.config.js      # Configuración de calidad y estilo de código (linter)
├── index.html            # Plantilla HTML principal
├── package.json          # Manifiesto de dependencias y scripts
├── package-lock.json     # Versiones exactas bloqueadas de dependencias
├── tsconfig.app.json     # Configuración de TypeScript y alias @/
└── vite.config.ts        # Configuración del empaquetador Vite y alias @/
```

Justificación de la arquitectura en `src/`
Se ha elegido una **arquitectura por capas** para separar responsabilidades y facilitar el crecimiento del proyecto en las siguientes actividades:
- **`components/`**: Agrupa elementos visuales desacoplados y reutilizables en distintas vistas (`Navbar` y `MediaCard`).
- **`pages/`**: Contiene las pantallas completas asociadas a cada ruta (`HomePage`, `CatalogPage` y `AboutPage`).
- **`styles/`**: Centraliza la paleta de colores, tipografía y espaciados globales en `global.css`.
