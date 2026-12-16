# Catálogo Cultural PWA

Esta aplicación web progresiva tiene como objetivo centralizar en un único catálogo personal películas, libros y videojuegos. De este modo, unifica en una sola plataforma experiencias culturales que actualmente se encuentran dispersas en servicios especializados como Letterboxd, Goodreads y Backloggd, permitiendo consultar sinopsis, tráilers, reseñas y valoraciones en un mismo entorno.

Para su desarrollo se ha elegido un stack basado en React 19 con TypeScript y empaquetado mediante Vite 8, utilizando React Router DOM para gestionar la navegación entre vistas. En las siguientes fases del proyecto se integrarán las APIs públicas de TMDB, Google Books y RAWG, y está previsto que el despliegue público final se realice mediante una URL accesible alojada en Vercel o Netlify.

Para instalar y ejecutar este proyecto en otra máquina, primero debes clonar el repositorio con el comando git clone seguido de la dirección de GitHub y entrar en la carpeta generada mediante el comando cd. A continuación, copia el archivo .env.example para crear tu propio archivo .env.local con las variables de entorno necesarias. Por último, ejecuta npm install para descargar todas las dependencias y arranca el servidor de desarrollo local ejecutando npm run dev.
