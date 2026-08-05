import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollProgress from './components/ScrollProgress';
import CookieConsent from './components/CookieConsent';

import Home from './pages/Home';
import Oferta from './pages/Oferta';
import Turnieje from './pages/Turnieje';
import Realizacje from './pages/Realizacje';
import Partnerzy from './pages/Partnerzy';
import Blog from './pages/Blog';
import Kontakt from './pages/Kontakt';
import FAQ from './pages/FAQ';
import ProgramKlub from './pages/ProgramKlub';
import Wycena from './pages/Wycena';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/oferta" element={<Oferta />} />
          <Route path="/turnieje" element={<Turnieje />} />
          <Route path="/realizacje" element={<Realizacje />} />
          <Route path="/partnerzy" element={<Partnerzy />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/program-klub" element={<ProgramKlub />} />
          <Route path="/wycena" element={<Wycena />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CookieConsent />
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.5rem', paddingTop: '70px', background: 'var(--color-navy)' }}>
      <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '6rem', color: 'var(--color-orange)', lineHeight: 1 }}>404</div>
      <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: '#f1f5f9', margin: 0 }}>Strona nie istnieje</h1>
      <a href="/" className="btn-primary">Wróć na stronę główną</a>
    </div>
  );
}

