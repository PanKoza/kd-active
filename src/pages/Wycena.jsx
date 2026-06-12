import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Wycena() {
  return (
    <>
      <SEO
        title="Zamów Wycenę"
        description="Zamów bezpłatną wycenę od KD Active. Sprzęt sportowy, odzież klubowa, organizacja turniejów i eventów. Odpowiadamy w 24h."
        canonical="/wycena"
      />

      <div style={{ paddingTop: '70px', background: 'linear-gradient(180deg, #080f1a 0%, var(--color-navy) 100%)', padding: '8rem 1.5rem 4rem' }}>
        <div className="container">
          <div className="accent-line" />
          <h1 className="section-title">Zamów <span>Wycenę</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7, marginTop: '1rem' }}>
            Wypełnij formularz, a my przygotujemy indywidualną wycenę dla Twojego klubu lub firmy.
            Odpowiadamy w ciągu 24 godzin.
          </p>
        </div>
      </div>

      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <WycenaForm />
        </div>
      </section>
    </>
  );
}

function WycenaForm() {
  const [form, setForm] = useState({
    name: '', club: '', phone: '', email: '',
    service: '', quantity: '', deadline: '', details: '',
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service) {
      setError('Wypełnij wymagane pola: Imię, E-mail i Rodzaj usługi.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Podaj poprawny adres e-mail.');
      return;
    }
    setError('');
    setSent(true);
  };

  const inputStyle = {
    width: '100%', background: 'var(--color-navy-light)',
    border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px',
    padding: '0.85rem 1rem', color: '#f1f5f9', fontSize: '0.95rem',
    outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box',
    fontFamily: 'Inter, sans-serif',
  };

  if (sent) {
    return (
      <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '8px', padding: '3rem', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: '#f1f5f9', margin: '0 0 0.75rem' }}>
          Zapytanie wysłane!
        </h2>
        <p style={{ color: '#94a3b8' }}>Wrócimy do Ciebie z wyceną w ciągu 24 godzin roboczych.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {error && (
        <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '6px', padding: '0.75rem 1rem', color: '#fca5a5', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
        {[
          { name: 'name', label: 'Imię i nazwisko *', type: 'text', placeholder: 'Jan Kowalski' },
          { name: 'club', label: 'Klub / Firma', type: 'text', placeholder: 'KS Przykład' },
          { name: 'phone', label: 'Telefon', type: 'tel', placeholder: '500 000 000' },
          { name: 'email', label: 'E-mail *', type: 'email', placeholder: 'jan@przykład.pl' },
        ].map((f) => (
          <div key={f.name}>
            <label style={{ display: 'block', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#cbd5e1', marginBottom: '0.5rem' }}>
              {f.label}
            </label>
            <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange} placeholder={f.placeholder}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-orange)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
          </div>
        ))}
      </div>

      <div>
        <label style={{ display: 'block', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#cbd5e1', marginBottom: '0.5rem' }}>
          Rodzaj usługi *
        </label>
        <select name="service" value={form.service} onChange={handleChange}
          style={{ ...inputStyle, cursor: 'pointer' }}
          onFocus={(e) => e.target.style.borderColor = 'var(--color-orange)'}
          onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
        >
          <option value="">-- Wybierz usługę --</option>
          <option value="sprzet">Sprzęt sportowy</option>
          <option value="odziez">Odzież sportowa / komplety</option>
          <option value="event">Organizacja turnieju / eventu</option>
          <option value="oboz">Obóz / camp sportowy</option>
          <option value="inne">Inne</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
        <div>
          <label style={{ display: 'block', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#cbd5e1', marginBottom: '0.5rem' }}>
            Szacunkowa ilość
          </label>
          <input type="text" name="quantity" value={form.quantity} onChange={handleChange} placeholder="np. 20 kompletów"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = 'var(--color-orange)'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#cbd5e1', marginBottom: '0.5rem' }}>
            Preferowany termin realizacji
          </label>
          <input type="text" name="deadline" value={form.deadline} onChange={handleChange} placeholder="np. koniec września"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = 'var(--color-orange)'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#cbd5e1', marginBottom: '0.5rem' }}>
          Szczegóły zamówienia
        </label>
        <textarea name="details" value={form.details} onChange={handleChange}
          placeholder="Opisz dokładnie, co potrzebujesz – kolory, wzory, logo, specjalne wymagania..."
          rows={5}
          style={{ ...inputStyle, resize: 'vertical' }}
          onFocus={(e) => e.target.style.borderColor = 'var(--color-orange)'}
          onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
        />
      </div>

      <button type="submit" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem', alignSelf: 'flex-start' }}>
        Wyślij zapytanie o wycenę
      </button>
    </form>
  );
}
