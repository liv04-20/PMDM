import { Link } from 'react-router-dom';

export function BarraNavegacion() {
  return (
    <nav style={{ padding: '1rem', background: '#000', display: 'flex', gap: '1.5rem' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Inicio</Link>
      <Link to="/catalogo" style={{ color: 'white', textDecoration: 'none' }}>Catálogo</Link>
      <Link to="/acerca-de" style={{ color: 'white', textDecoration: 'none' }}>Acerca de</Link>
    </nav>
  );
}
