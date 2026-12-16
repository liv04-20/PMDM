Registro de Uso de IA

- **Qué se pidió:** Inicialización de proyecto con React + TypeScript + Vite, configuración de alias `@/`, separación de variables de entorno y estructura base navegable en `src/`.
- **Qué generó:** Configuración de alias en Vite y TypeScript, componentes reutilizables (`Navbar`, `MediaCard`), tres pantallas navegables y plantillas de documentación técnica.
- **Qué se aceptó y qué se corrigió:** Se aceptó la arquitectura por capas en `src/`. Se eliminó `baseUrl` de `tsconfig.app.json` por estar obsoleto en TypeScript 6.0, se adaptó `vite.config.ts` con `fileURLToPath` y se evitó crear carpetas vacías antes de tiempo.
