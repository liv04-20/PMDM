import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BarraNavegacion } from '@/componentes/BarraNavegacion';
import { PaginaInicio } from '@/paginas/PaginaInicio';
import { PaginaCatalogo } from '@/paginas/PaginaCatalogo';
import { PaginaAcercaDe } from '@/paginas/PaginaAcercaDe';

export function App() {
  return (
    <BrowserRouter>
      <BarraNavegacion />
      <Routes>
        <Route path="/" element={<PaginaInicio />} />
        <Route path="/catalogo" element={<PaginaCatalogo />} />
        <Route path="/acerca-de" element={<PaginaAcercaDe />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
