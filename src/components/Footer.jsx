import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#080f1a', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '4rem 1.5rem 2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', marginBottom: '1rem' }}>
              <img
                src="/logo.png"
                alt="KD Active – Driven by Passion"
                style={{ height: '48px', width: 'auto' }}
                onError={(e) => { e.target.onerror = null; e.target.src = '/logo.svg'; }}
              />
            </Link>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.7, margin: 0 }}>
              Kompleksowa obsługa klubów sportowych. Twoja wizja – nasza realizacja.
            </p>
          </div>

          {/* Nawigacja */}
          <div>
            <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-orange)', marginBottom: '1rem', marginTop: 0 }}>
              Nawigacja
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                ['/', 'Strona główna'],
                ['/oferta', 'Oferta'],
                ['/turnieje', 'Turnieje i Eventy'],
                ['/realizacje', 'Realizacje'],
                ['/program-klub', 'Program Klub'],
                ['/faq', 'FAQ'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.target.style.color = '#f1f5f9'}
                    onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-orange)', marginBottom: '1rem', marginTop: 0 }}>
              Kontakt
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                <div style={{ color: '#f1f5f9', fontWeight: 600, marginBottom: '0.15rem' }}>Turnieje i eventy</div>
                <a href="tel:+48537203050" style={{ color: '#94a3b8', textDecoration: 'none' }}>537-203-050</a>
              </div>
              <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                <div style={{ color: '#f1f5f9', fontWeight: 600, marginBottom: '0.15rem' }}>Sprzęt i odzież</div>
                <a href="tel:+48695165705" style={{ color: '#94a3b8', textDecoration: 'none' }}>695-165-705</a>
              </div>
              <a href="mailto:kdactive.biuro@gmail.com" style={{ color: '#94a3b8', fontSize: '0.875rem', textDecoration: 'none' }}>
                kdactive.biuro@gmail.com
              </a>
              <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                Ząbkowice Śląskie
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-orange)', marginBottom: '1rem', marginTop: 0 }}>
              Social Media
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { href: 'https://www.facebook.com/profile.php?id=61565913293575', label: 'Facebook – Turnieje i eventy' },
                { href: 'https://www.facebook.com/profile.php?id=61582522408138', label: 'Facebook – Sprzęt i odzież' },
                { href: 'https://www.facebook.com/profile.php?id=61586655925795', label: 'Facebook – Obozy i campy' },
                { href: 'https://www.instagram.com/kd.active_25', label: 'Instagram @kd.active_25' },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#94a3b8', fontSize: '0.8rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--color-orange)'}
                  onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
                >
                  → {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', color: '#475569', fontSize: '0.8rem' }}>
          <span>© {year} K&D Active Damian Cupiał · NIP: 8871830803 · Ząbkowice Śląskie</span>
          <span>Wszelkie prawa zastrzeżone</span>
        </div>
      </div>
    </footer>
  );
}
