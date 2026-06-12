import SEO from '../components/SEO';

const partners = [
  { name: 'Keeza', category: 'Odzież sportowa', desc: 'Producent profesjonalnej odzieży sportowej i klubowej.' },
  { name: 'Adidas', category: 'Odzież i obuwie', desc: 'Światowy lider w produkcji sprzętu i odzieży sportowej.' },
  { name: 'Nike', category: 'Odzież i obuwie', desc: 'Jeden z największych producentów artykułów sportowych na świecie.' },
  { name: 'Puma', category: 'Odzież i obuwie', desc: 'Renomowana marka odzieżowa specjalizująca się w sporcie.' },
  { name: 'Under Armour', category: 'Odzież sportowa', desc: 'Zaawansowana odzież techniczna dla sportowców.' },
  { name: 'Yakimasport', category: 'Sprzęt sportowy', desc: 'Wiodący dostawca sprzętu treningowego i akcesoriów sportowych.' },
];

export default function Partnerzy() {
  return (
    <>
      <SEO
        title="Partnerzy"
        description="Partnerzy KD Active: Keeza, Adidas, Nike, Puma, Under Armour, Yakimasport oraz partnerzy lokalni i sponsorzy."
        canonical="/partnerzy"
      />

      <div style={{ paddingTop: '70px', background: 'linear-gradient(180deg, #080f1a 0%, var(--color-navy) 100%)', padding: '8rem 1.5rem 4rem' }}>
        <div className="container">
          <div className="accent-line" />
          <h1 className="section-title">Nasi <span>Partnerzy</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7, marginTop: '1rem' }}>
            Współpracujemy z renomowanymi markami sportowymi, aby zapewnić najwyższą jakość sprzętu i odzieży.
          </p>
        </div>
      </div>

      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {partners.map((p) => (
              <div key={p.name} className="card">
                <div style={{
                  width: '100%', height: '100px', borderRadius: '6px',
                  background: 'var(--color-navy-mid)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', marginBottom: '1.25rem',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <span style={{
                    fontFamily: 'Montserrat, sans-serif', fontWeight: 900,
                    fontSize: '1.5rem', color: '#64748b', letterSpacing: '0.08em', textTransform: 'uppercase',
                  }}>
                    {p.name}
                  </span>
                </div>
                <div style={{ display: 'inline-block', background: 'rgba(232,96,28,0.1)', border: '1px solid rgba(232,96,28,0.2)', borderRadius: '4px', padding: '0.2rem 0.6rem', marginBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--color-orange)', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {p.category}
                  </span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '4rem', padding: '2.5rem', background: 'var(--color-navy-light)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.07)' }}>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: '#f1f5f9', margin: '0 0 0.75rem' }}>
              Partnerzy lokalni i sponsorzy
            </h2>
            <p style={{ color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>
              Współpracujemy również z partnerami lokalnymi, samorządami i sponsorami wydarzeń sportowych.
              Jeśli chcesz zostać naszym partnerem – skontaktuj się z nami!
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
