import { useState } from 'react';
import SEO from '../components/SEO';

export default function Kontakt() {
  const [form, setForm] = useState({ name: '', club: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Wypełnij wymagane pola: Imię i nazwisko, E-mail oraz Treść wiadomości.');
      return;
    }
    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Podaj poprawny adres e-mail.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <>
      <SEO
        title="Kontakt"
        description="Skontaktuj się z KD Active: telefon 537-203-050, e-mail kdactive.biuro@gmail.com. Ząbkowice Śląskie. Formularz kontaktowy online."
        canonical="/kontakt"
      />

      <div style={{ paddingTop: '70px', background: 'linear-gradient(180deg, #080f1a 0%, var(--color-navy) 100%)', padding: '8rem 1.5rem 4rem' }}>
        <div className="container">
          <div className="accent-line" />
          <h1 className="section-title"><span>Kontakt</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7, marginTop: '1rem' }}>
            Skontaktuj się z nami – odpowiadamy w ciągu 24 godzin.
          </p>
        </div>
      </div>

      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

            {/* Info */}
            <div>
              <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#f1f5f9', margin: '0 0 2rem' }}>
                Dane kontaktowe
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Phones */}
                <div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-orange)', marginBottom: '0.75rem' }}>
                    Telefon
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div>
                      <div style={{ color: '#cbd5e1', fontSize: '0.8rem', marginBottom: '0.2rem' }}>Turnieje i eventy</div>
                      <a href="tel:+48537203050" style={{ color: '#f1f5f9', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem', textDecoration: 'none' }}>
                        537-203-050
                      </a>
                    </div>
                    <div>
                      <div style={{ color: '#cbd5e1', fontSize: '0.8rem', marginBottom: '0.2rem' }}>Sprzęt sportowy / wizualizacja</div>
                      <a href="tel:+48695165705" style={{ color: '#f1f5f9', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem', textDecoration: 'none' }}>
                        695-165-705
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-orange)', marginBottom: '0.5rem' }}>
                    E-mail
                  </div>
                  <a href="mailto:kdactive.biuro@gmail.com" style={{ color: '#f1f5f9', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '1rem', textDecoration: 'none' }}>
                    kdactive.biuro@gmail.com
                  </a>
                </div>

                {/* Address */}
                <div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-orange)', marginBottom: '0.5rem' }}>
                    Adres
                  </div>
                  <div style={{ color: '#f1f5f9', fontSize: '1rem', lineHeight: 1.6 }}>
                    Rynek 34/2<br />
                    57-200 Ząbkowice Śląskie
                  </div>
                </div>

                {/* Social */}
                <div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-orange)', marginBottom: '0.75rem' }}>
                    Facebook
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {[
                      { href: 'https://www.facebook.com/profile.php?id=61565913293575', label: 'Turnieje i eventy sportowe' },
                      { href: 'https://www.facebook.com/profile.php?id=61582522408138', label: 'Sprzęt sportowy i odzież' },
                      { href: 'https://www.facebook.com/profile.php?id=61586655925795', label: 'Obozy, campy, treningi' },
                    ].map((s) => (
                      <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer"
                        style={{ color: '#94a3b8', fontSize: '0.875rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#94a3b8">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        {s.label}
                      </a>
                    ))}
                  </div>
                  <div style={{ marginTop: '0.75rem' }}>
                    <a href="https://www.instagram.com/kd.active_25" target="_blank" rel="noopener noreferrer"
                      style={{ color: '#94a3b8', fontSize: '0.875rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#94a3b8">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                      @kd.active_25
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#f1f5f9', margin: '0 0 2rem' }}>
                Formularz kontaktowy
              </h2>

              {sent ? (
                <div style={{
                  background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)',
                  borderRadius: '8px', padding: '2rem', textAlign: 'center',
                }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✅</div>
                  <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: '#f1f5f9', margin: '0 0 0.5rem' }}>
                    Wiadomość wysłana!
                  </h3>
                  <p style={{ color: '#94a3b8', margin: 0 }}>
                    Odpowiemy w ciągu 24 godzin na podany adres e-mail.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {error && (
                    <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '6px', padding: '0.75rem 1rem', color: '#fca5a5', fontSize: '0.875rem' }}>
                      {error}
                    </div>
                  )}

                  {[
                    { name: 'name', label: 'Imię i nazwisko *', type: 'text', placeholder: 'Jan Kowalski' },
                    { name: 'club', label: 'Klub / Firma', type: 'text', placeholder: 'KS Przykład' },
                    { name: 'phone', label: 'Telefon', type: 'tel', placeholder: '500 000 000' },
                    { name: 'email', label: 'E-mail *', type: 'email', placeholder: 'jan@przykład.pl' },
                  ].map((field) => (
                    <div key={field.name}>
                      <label style={{ display: 'block', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#cbd5e1', marginBottom: '0.5rem' }}>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        style={{
                          width: '100%', background: 'var(--color-navy-light)',
                          border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px',
                          padding: '0.85rem 1rem', color: '#f1f5f9', fontSize: '0.95rem',
                          outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--color-orange)'}
                        onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                      />
                    </div>
                  ))}

                  <div>
                    <label style={{ display: 'block', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#cbd5e1', marginBottom: '0.5rem' }}>
                      Treść wiadomości *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Opisz czego szukasz lub w czym możemy pomóc..."
                      rows={5}
                      style={{
                        width: '100%', background: 'var(--color-navy-light)',
                        border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px',
                        padding: '0.85rem 1rem', color: '#f1f5f9', fontSize: '0.95rem',
                        outline: 'none', resize: 'vertical', transition: 'border-color 0.2s',
                        boxSizing: 'border-box', fontFamily: 'Inter, sans-serif',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--color-orange)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem', alignSelf: 'flex-start' }}>
                    Wyślij wiadomość
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
