import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const tabs = ['Sprzęt sportowy', 'Odzież sportowa', 'Personalizacja'];

const equipment = [
  { icon: '⚽', name: 'Piłki treningowe i meczowe', desc: 'Szeroki wybór piłek do różnych dyscyplin sportowych.' },
  { icon: '🥅', name: 'Bramki', desc: 'Bramki treningowe, przenośne i stałe do różnych nawierzchni.' },
  { icon: '🪜', name: 'Drabinki koordynacyjne', desc: 'Do treningu szybkości i koordynacji ruchowej.' },
  { icon: '🚧', name: 'Płotki treningowe', desc: 'Płotki do treningu skoczności i zwinności.' },
  { icon: '🔵', name: 'Znaczniki i pachołki', desc: 'Oznaczenia boisk, stref i ćwiczeń treningowych.' },
  { icon: '🎽', name: 'Akcesoria trenerskie', desc: 'Tablice taktyczne, kamizelki treningowe, gwizdki, stopery.' },
  { icon: '🏟️', name: 'Wyposażenie boisk', desc: 'Siatki, słupki, linie boisk i kompletne wyposażenie obiektów.' },
];

const clothing = [
  { icon: '👕', name: 'Komplety meczowe', desc: 'Koszulki + spodenki + getry w barwach klubowych.' },
  { icon: '🧥', name: 'Dresy klubowe', desc: 'Bluzy i spodnie dresowe z personalizacją.' },
  { icon: '🧤', name: 'Kurtki zimowe', desc: 'Ciepłe kurtki z wiatrówką do treningów w trudnych warunkach.' },
  { icon: '🧶', name: 'Ortaliony', desc: 'Lekkie, wodoodporne wiatrówki klubowe.' },
  { icon: '👟', name: 'Bluzy', desc: 'Bluzy z kapturem i bez – idealne na każdą pogodę.' },
  { icon: '👚', name: 'Koszulki bawełniane', desc: 'Bawełniane koszulki z nadrukiem na eventy i promocje.' },
  { icon: '🎒', name: 'Torby i plecaki', desc: 'Torby sportowe i plecaki z logo klubu.' },
];

const personalization = [
  { icon: '🔢', name: 'Nadruki numerów', desc: 'Profesjonalne numery na koszulkach metodą flokowania i sublimacji.' },
  { icon: '✍️', name: 'Nazwiska zawodników', desc: 'Indywidualne personalizowanie koszulek i sprzętu.' },
  { icon: '🛡️', name: 'Herby klubowe', desc: 'Hafty i nadruki herbów z zachowaniem pełnej szczegółowości.' },
  { icon: '🏷️', name: 'Logotypy sponsorów', desc: 'Umieszczanie reklam i patronów na odzieży sportowej.' },
  { icon: '🎨', name: 'Grafiki reklamowe', desc: 'Indywidualne projekty graficzne dla klubów i firm.' },
];

const tabContent = [equipment, clothing, personalization];

export default function Oferta() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <SEO
        title="Oferta – Sprzęt, Odzież, Personalizacja"
        description="Pełna oferta KD Active: sprzęt sportowy, odzież klubowa z personalizacją (komplety meczowe, dresy, kurtki), sprzęt treningowy i wyposażenie boisk."
        canonical="/oferta"
      />

      {/* Page header */}
      <div style={{
        paddingTop: '70px',
        background: 'linear-gradient(180deg, #080f1a 0%, var(--color-navy) 100%)',
        padding: '8rem 1.5rem 4rem',
      }}>
        <div className="container">
          <div className="accent-line" />
          <h1 className="section-title">Nasza <span>Oferta</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7, marginTop: '1rem' }}>
            Kompleksowe wyposażenie dla klubów, szkół, akademii i klientów indywidualnych.
            Sprzęt treningowy, odzież z personalizacją i akcesoria sportowe.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <section className="section-pad" style={{ background: 'var(--color-navy)', paddingTop: '3rem' }}>
        <div className="container">
          {/* Tab bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0' }}>
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                style={{
                  fontFamily: 'Montserrat, sans-serif', fontWeight: 700,
                  fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em',
                  color: activeTab === i ? 'var(--color-orange)' : '#64748b',
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '1rem 1.5rem',
                  borderBottom: activeTab === i ? '2px solid var(--color-orange)' : '2px solid transparent',
                  transition: 'color 0.2s',
                  marginBottom: '-1px',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {tabContent[activeTab].map((item) => (
              <div key={item.name} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ fontSize: '1.75rem', flexShrink: 0, lineHeight: 1 }}>{item.icon}</div>
                <div>
                  <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#f1f5f9', margin: '0 0 0.4rem' }}>{item.name}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad" style={{ background: 'var(--color-navy-light)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Zamów <span>wycenę</span>
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Nie ma Cię na liście? Zrealizujemy niestandardowe zamówienia. Skontaktuj się z nami!
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/wycena" className="btn-primary">Zamów wycenę</Link>
            <Link to="/kontakt" className="btn-outline">Kontakt</Link>
          </div>
        </div>
      </section>
    </>
  );
}
