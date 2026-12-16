import { TarjetaObra } from '@/componentes/TarjetaObra';

export function PaginaInicio() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Mi Catálogo Cultural</h1>
      <p>Películas, libros y videojuegos en un solo lugar.</p>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
        <TarjetaObra titulo="Dune: Parte Dos" categoria="Película" valoracion={5} />
        <TarjetaObra titulo="El nombre del viento" categoria="Libro" valoracion={4.5} />
        <TarjetaObra titulo="Elden Ring" categoria="Videojuego" valoracion={5} />
      </div>
    </div>
  );
}
