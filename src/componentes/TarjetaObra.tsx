interface PropiedadesTarjeta {
  titulo: string;
  categoria: 'Película' | 'Libro' | 'Videojuego';
  valoracion: number;
}

export function TarjetaObra({ titulo, categoria, valoracion }: PropiedadesTarjeta) {
  return (
    <div style={{ background: 'var(--color-tarjeta)', padding: '1rem', borderRadius: '8px', width: '200px' }}>
      <span style={{ color: 'var(--color-primario)', fontSize: '0.8rem', fontWeight: 'bold' }}>{categoria}</span>
      <h3 style={{ margin: '0.5rem 0' }}>{titulo}</h3>
      <p style={{ color: 'var(--texto-secundario)', margin: 0 }}>Valoración: {valoracion}/5 ⭐</p>
    </div>
  );
}
