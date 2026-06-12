import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

const categories = [
  {
    label: 'Komplety meczowe',
    icon: '👕',
    items: ['Koszulki meczowe', 'Spodenki', 'Getry', 'Komplety juniorskie', 'Komplety seniorskie'],
  },
  {
    label: 'Dresy klubowe',
    icon: '🧥',
    items: ['Bluzy z kapturem', 'Spodnie dresowe', 'Zestawy dresowe', 'Dresy juniorskie'],
  },
  {
    label: 'Kurtki',
    icon: '🧤',
    items: ['Kurtki zimowe', 'Ortaliony', 'Kurtki softshell', 'Kamizelki'],
  },
  {
    label: 'Eventy sportowe',
    icon: '🏆',
    items: ['Europark Cup', 'Orzeł Winter Cup', 'KD Youth League', 'Dni sportu'],
  },
  {
    label: 'Turnieje',
    icon: '⚽',
    items: ['Turnieje halowe', 'Turnieje terenowe', 'Ligi szkolne', 'Projekty samorządowe'],
  },
  {
    label: 'Obozy',
    icon: '🏕️',
    items: ['Obozy letnie', 'Obozy zimowe', 'Campy dla akademii', 'Rekreacja sportowa'],
  },
];

export default function Realizacje() {
  return (
    <>
      <SEO
        title="Realizacje – Galeria"
        description="Galeria realizacji KD Active: komplety meczowe, dresy klubowe, kurtki, eventy sportowe, turnieje i obozy. Zobacz nasze dotychczasowe projekty."
        canonical="/realizacje"
      />

      {/* Header */}
      <div style={{ paddingTop: '70px', background: 'linear-gradient(180deg, #080f1a 0%, var(--color-navy) 100%)', padding: '8rem 1.5rem 4rem' }}>
        <div className="container">
          <div className="accent-line" />
          <h1 className="section-title">Nasze <span>Realizacje</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7, marginTop: '1rem' }}>
            Prezentujemy wybrane projekty zrealizowane dla klubów, szkół, akademii i samorządów.
          </p>
        </div>
      </div>

      {/* Gallery grid */}
      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {categories.map((cat) => (
              <div key={cat.label} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
                {/* Placeholder for image */}
                <div style={{
                  width: '100%', height: '200px', borderRadius: '6px',
                  background: 'linear-gradient(135deg, var(--color-navy-mid) 0%, #0a1520 100%)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem', fontSize: '3rem',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <span>{cat.icon}</span>
                  <span style={{ fontSize: '0.7rem', color: '#475569', marginTop: '0.5rem', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Zdjęcia wkrótce
                  </span>
                </div>
                <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#f1f5f9', margin: '0 0 0.75rem' }}>
                  {cat.label}
                </h3>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {cat.items.map((item) => (
                    <li key={item} style={{ color: '#64748b', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ color: 'var(--color-orange)', fontSize: '0.6rem' }}>▶</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad" style={{ background: 'var(--color-navy-light)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Chcesz zobaczyć <span>więcej?</span>
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Mamy wiele realizacji, które chętnie pokażemy na życzenie. Napisz do nas!
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/kontakt" className="btn-primary">Kontakt</Link>
            <Link to="/wycena" className="btn-outline">Zamów wycenę</Link>
          </div>
        </div>
      </section>
    </>
  );
}
