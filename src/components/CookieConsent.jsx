import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem('cookie-consent', 'rejected');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'min(92vw, 640px)',
      background: 'var(--color-navy-mid)',
      border: '1px solid rgba(232,96,28,0.3)',
      borderRadius: '8px',
      padding: '1.25rem 1.5rem',
      zIndex: 9999,
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
    }}>
      <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
        Używamy plików cookie, aby poprawić jakość korzystania ze strony. Możesz zaakceptować wszystkie pliki cookie lub je odrzucić.{' '}
        <a href="/polityka-prywatnosci" style={{ color: 'var(--color-orange)', textDecoration: 'underline' }}>
          Polityka prywatności
        </a>
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        <button
          onClick={reject}
          style={{
            padding: '0.6rem 1.4rem',
            borderRadius: '4px',
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'transparent',
            color: '#94a3b8',
            fontFamily: 'var(--font-heading)',
            fontWeight: 600,
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            transition: 'border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; e.currentTarget.style.color = '#f1f5f9'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#94a3b8'; }}
        >
          Odrzuć
        </button>
        <button
          onClick={accept}
          style={{
            padding: '0.6rem 1.4rem',
            borderRadius: '4px',
            border: 'none',
            background: 'var(--color-orange)',
            color: '#fff',
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--color-orange-dark)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'var(--color-orange)'}
        >
          Akceptuj
        </button>
      </div>
    </div>
  );
}
