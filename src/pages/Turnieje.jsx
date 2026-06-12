import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const tournaments = [
  { name: 'Europark Cup', desc: 'Prestiżowy turniej dla akademii piłkarskich', icon: '🏆' },
  { name: 'Orzeł Winter Cup', desc: 'Zimowy turniej halowy dla klubów', icon: '🦅' },
  { name: 'KD Active Youth Regional League', desc: 'Regionalna liga dla młodych zawodników', icon: '⚽' },
  { name: 'Turnieje dla szkół', desc: 'Dni sportu i rozgrywki szkolne', icon: '🏫' },
  { name: 'Projekty Ministerialne', desc: 'Eventy realizowane w ramach programów rządowych', icon: '🏛️' },
  { name: 'Projekty Samorządowe', desc: 'Eventy dla gmin i samorządów lokalnych', icon: '🌍' },
];

const scope = [
  { icon: '📋', item: 'Regulaminy i harmonogramy' },
  { icon: '🗂️', item: 'Obsługa biura zawodów' },
  { icon: '🦺', item: 'Sędziowie' },
  { icon: '🎤', item: 'Spiker' },
  { icon: '🥇', item: 'Medale i puchary' },
  { icon: '🔊', item: 'Nagłośnienie' },
  { icon: '📸', item: 'Obsługa medialna' },
  { icon: '🏕️', item: 'Obozy i campy sportowe' },
];

export default function Turnieje() {
  return (
    <>
      <SEO
        title="Turnieje i Eventy Sportowe"
        description="KD Active organizuje turnieje sportowe, pikniki, dni sportu i eventy integracyjne. Europark Cup, Orzeł Winter Cup, projekty samorządowe i ministerialne."
        canonical="/turnieje"
      />

      {/* Header */}
      <div style={{ paddingTop: '70px', background: 'linear-gradient(180deg, #080f1a 0%, var(--color-navy) 100%)', padding: '8rem 1.5rem 4rem' }}>
        <div className="container">
          <div className="accent-line" />
          <h1 className="section-title">Turnieje <span>i Eventy</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '620px', lineHeight: 1.7, marginTop: '1rem' }}>
            Organizujemy turnieje, pikniki sportowe, dni sportu, festyny oraz wydarzenia integracyjne.
            Zapewniamy kompleksową obsługę organizacyjną od A do Z.
          </p>
        </div>
      </div>

      {/* Realizacje */}
      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container">
          <div className="accent-line" />
          <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>
            Nasze <span>realizacje</span>
          </h2>
          <p style={{ color: '#94a3b8', marginBottom: '3rem', lineHeight: 1.7 }}>
            Mamy doświadczenie w organizacji różnorodnych wydarzeń sportowych
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {tournaments.map((t) => (
              <div key={t.name} className="card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '12px',
                  background: 'rgba(232,96,28,0.1)', border: '1px solid rgba(232,96,28,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.75rem', flexShrink: 0,
                }}>
                  {t.icon}
                </div>
                <div>
                  <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#f1f5f9', margin: '0 0 0.3rem' }}>{t.name}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zakres obsługi */}
      <section className="section-pad" style={{ background: 'var(--color-navy-light)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>
            <div>
              <div className="accent-line" />
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                Zakres <span>obsługi</span>
              </h2>
              <p style={{ color: '#94a3b8', lineHeight: 1.8 }}>
                Przejmujemy całą organizację – od pierwszego kontaktu do podsumowania po evencie.
                Zapewniamy profesjonalną obsługę każdego szczegółu.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <Link to="/wycena" className="btn-primary">Zapytaj o wycenę</Link>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {scope.map((s) => (
                <div key={s.item} style={{
                  background: 'var(--color-navy)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '8px',
                  padding: '1.25rem',
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                }}>
                  <span style={{ fontSize: '1.4rem' }}>{s.icon}</span>
                  <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.85rem', color: '#cbd5e1' }}>{s.item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Obozy */}
      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container">
          <div style={{ maxWidth: '700px' }}>
            <div className="accent-line" />
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Obozy <span>i Campy</span>
            </h2>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              Przygotowujemy <strong style={{ color: '#f1f5f9' }}>obozy sportowe i rekreacyjne</strong> dla dzieci, młodzieży oraz klubów sportowych.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: '2rem' }}>
              Zapewniamy kompleksową organizację pobytu, atrakcji i programu sportowego.
              Każdy obóz dopasowujemy indywidualnie do potrzeb grupy.
            </p>
            <Link to="/kontakt" className="btn-primary">Skontaktuj się</Link>
          </div>
        </div>
      </section>
    </>
  );
}
