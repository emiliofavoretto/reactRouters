import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './componentes/NavBar/NavBar';
import Footer from './componentes/Footer/Footer';
import Home from './pages/Home/Home';
import Sobre from './pages/Sobre/Sobre';
import Servicos from './pages/Servicos/Servicos';
import Contato from './pages/Contato/Contato';
import Extra from './pages/Extra/extra';
import NotFound from './pages/NotFound/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ minHeight:'80vh', padding: '20px'}}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/extra" element={<Extra />} />
        <Route path="/inicio" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;