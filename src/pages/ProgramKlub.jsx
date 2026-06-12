import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const benefits = [
  { icon: '💰', title: 'Preferencyjne ceny', desc: 'Stałe rabaty na odzież, sprzęt i organizację eventów dla klubów w programie.' },
  { icon: '🎨', title: 'Bezpłatne wizualizacje', desc: 'Nieograniczona liczba projektów graficznych i wizualizacji strojów klubowych.' },
  { icon: '⚡', title: 'Priorytetowa realizacja', desc: 'Zamówienia klubów partnerskich realizowane w pierwszej kolejności.' },
  { icon: '🤝', title: 'Dedykowany opiekun', desc: 'Jeden punkt kontaktowy dla wszystkich potrzeb Twojego klubu.' },
  { icon: '📦', title: 'Magazyn klubowy', desc: 'Możliwość utrzymania stanów magazynowych dla Twojego klubu.' },
  { icon: '📣', title: 'Promocja klubu', desc: 'Wspólne działania marketingowe i promocja na naszych kanałach.' },
];

const tiers = [
  {
    name: 'Klub Starter',
    price: 'Bezpłatny',
    desc: 'Dla nowych klubów',
    features: ['Rabat 5% na odzież', 'Bezpłatna wizualizacja', 'Kontakt mailowy'],
    highlighted: false,
  },
  {
    name: 'Klub Pro',
    price: 'Kontakt w celu wyceny',
    desc: 'Dla aktywnych klubów',
    features: ['Rabat 10–15% na odzież', 'Bezpłatne wizualizacje bez limitu', 'Dedykowany opiekun', 'Priorytetowa realizacja', 'Promocja na social media'],
    highlighted: true,
  },
  {
    name: 'Klub Premium',
    price: 'Indywidualna oferta',
    desc: 'Dla akademii i dużych klubów',
    features: ['Maksymalne rabaty', 'Obsługa eventów i turniejów', 'Magazyn klubowy', 'Program patronacki', 'Pełna obsługa medialna'],
    highlighted: false,
  },
];

export default function ProgramKlub() {
  return (
    <>
      <SEO
        title="Program Klub – Oferta dla Klubów Sportowych"
        description="Program Klub KD Active: preferencyjne warunki współpracy dla klubów sportowych, akademii i szkół. Rabaty, wizualizacje, dedykowany opiekun i priorytetowa obsługa."
        canonical="/program-klub"
      />

      {/* Header */}
      <div style={{ paddingTop: '70px', background: 'linear-gradient(135deg, #080f1a 0%, #0d1b2a 60%, #111e30 100%)', padding: '8rem 1.5rem 4rem', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', right: 0, top: 0, width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(232,96,28,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative' }}>
          <div style={{ display: 'inline-block', background: 'rgba(232,96,28,0.12)', border: '1px solid rgba(232,96,28,0.3)', borderRadius: '100px', padding: '0.35rem 1rem', marginBottom: '1.5rem' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-orange)' }}>
              Nowa inicjatywa
            </span>
          </div>
          <div className="accent-line" />
          <h1 className="section-title">Program <span>Klub</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '620px', lineHeight: 1.7, marginTop: '1rem', fontSize: '1.05rem' }}>
            Dedykowany program współpracy dla klubów sportowych, akademii i szkół.
            Dołącz do grona partnerów KD Active i korzystaj z wyjątkowych warunków.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link to="/kontakt" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
              Dołącz do programu
            </Link>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
            <h2 className="section-title">Co zyskuje <span>Twój klub?</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {benefits.map((b) => (
              <div key={b.title} className="card">
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{b.icon}</div>
                <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#f1f5f9', margin: '0 0 0.5rem' }}>{b.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.7, margin: 0 }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="section-pad" style={{ background: 'var(--color-navy-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
            <h2 className="section-title">Poziomy <span>programu</span></h2>
            <p style={{ color: '#94a3b8', marginTop: '1rem' }}>Wybierz pakiet dopasowany do potrzeb Twojego klubu</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
            {tiers.map((tier) => (
              <div key={tier.name} style={{
                background: tier.highlighted ? 'linear-gradient(135deg, var(--color-orange-dark) 0%, var(--color-orange) 100%)' : 'var(--color-navy)',
                border: tier.highlighted ? 'none' : '1px solid rgba(255,255,255,0.07)',
                borderRadius: '12px', padding: '2rem',
                position: 'relative',
              }}>
                {tier.highlighted && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: '#fff', color: 'var(--color-orange-dark)', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.25rem 1rem', borderRadius: '100px' }}>
                    Najpopularniejszy
                  </div>
                )}
                <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: tier.highlighted ? '#fff' : '#f1f5f9', margin: '0 0 0.25rem' }}>
                  {tier.name}
                </h3>
                <div style={{ color: tier.highlighted ? 'rgba(255,255,255,0.8)' : '#94a3b8', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
                  {tier.desc}
                </div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '1.1rem', color: tier.highlighted ? '#fff' : 'var(--color-orange)', marginBottom: '1.5rem' }}>
                  {tier.price}
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {tier.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: tier.highlighted ? 'rgba(255,255,255,0.9)' : '#94a3b8', fontSize: '0.875rem' }}>
                      <span style={{ color: tier.highlighted ? '#fff' : 'var(--color-orange)', fontWeight: 700 }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/kontakt" style={{
                  display: 'block', textAlign: 'center', textDecoration: 'none',
                  background: tier.highlighted ? '#fff' : 'var(--color-orange)',
                  color: tier.highlighted ? 'var(--color-orange-dark)' : '#fff',
                  fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.875rem',
                  letterSpacing: '0.05em', textTransform: 'uppercase',
                  padding: '0.85rem', borderRadius: '4px',
                  transition: 'opacity 0.2s',
                }}>
                  Dowiedz się więcej
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming soon notice */}
      <section className="section-pad" style={{ background: 'var(--color-navy)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '700px' }}>
          <div style={{ background: 'rgba(232,96,28,0.08)', border: '1px solid rgba(232,96,28,0.2)', borderRadius: '12px', padding: '2.5rem' }}>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, color: '#f1f5f9', margin: '0 0 1rem' }}>
              Pełna treść programu wkrótce
            </h2>
            <p style={{ color: '#94a3b8', lineHeight: 1.7, margin: '0 0 1.5rem' }}>
              Pracujemy nad szczegółową dokumentacją Programu Klub.
              Tymczasem zapraszamy do bezpośredniego kontaktu – chętnie odpowiemy na wszystkie pytania!
            </p>
            <Link to="/kontakt" className="btn-primary">Skontaktuj się z nami</Link>
          </div>
        </div>
      </section>
    </>
  );
}
