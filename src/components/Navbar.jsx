import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Strona główna' },
  { to: '/oferta', label: 'Oferta' },
  { to: '/turnieje', label: 'Turnieje i Eventy' },
  { to: '/realizacje', label: 'Realizacje' },
  { to: '/partnerzy', label: 'Partnerzy' },
  { to: '/blog', label: 'Aktualności' },
  { to: '/program-klub', label: 'Program Klub' },
  { to: '/faq', label: 'FAQ' },
  { to: '/kontakt', label: 'Kontakt' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? 'rgba(13,27,42,0.97)' : 'rgba(13,27,42,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        transition: 'background 0.3s',
      }}
    >
      <nav
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img
            src="/logo.png"
            alt="KD Active – Driven by Passion"
            style={{ height: '44px', width: 'auto' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/logo.svg';
              e.target.style.height = '40px';
            }}
          />
        </Link>

        {/* Desktop nav */}
        <ul style={{ display: 'flex', gap: '0.25rem', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: isActive ? 'var(--color-orange)' : '#cbd5e1',
                  textDecoration: 'none',
                  padding: '0.4rem 0.65rem',
                  borderRadius: '4px',
                  transition: 'color 0.2s',
                  whiteSpace: 'nowrap',
                })}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link to="/wycena" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.78rem' }}>
              Zamów wycenę
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem',
            color: '#f1f5f9',
          }}
          className="hamburger"
        >
          {open ? (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: 'rgba(13,27,42,0.98)',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            padding: '1rem 1.5rem 1.5rem',
          }}
          className="mobile-menu"
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  style={({ isActive }) => ({
                    display: 'block',
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: isActive ? 'var(--color-orange)' : '#cbd5e1',
                    textDecoration: 'none',
                    padding: '0.75rem 0.5rem',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                  })}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li style={{ marginTop: '1rem' }}>
              <Link to="/wycena" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Zamów wycenę
              </Link>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
