import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Animate from '../components/Animate';
import AnimatedCounter from '../components/AnimatedCounter';

export default function Home() {
  return (
    <>
      <SEO
        title="Strona Główna"
        description="KD Active – kompleksowa obsługa klubów sportowych. Sprzęt sportowy, odzież klubowa z personalizacją, organizacja turniejów, eventów i obozów sportowych."
        canonical="/"
      />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <PartnersSection />
      <CtaSection />
    </>
  );
}

/* ─── HERO ─── */
function Hero() {
  const ease = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  const anim = (delay) => `fadeInUp 0.75s ${ease} ${delay}ms both`;

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #060d16 0%, #0d1b2a 55%, #101e2e 100%)',
        paddingTop: '70px',
      }}
    >
      {/* ── Animated background layer ── */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>

        {/* Large pulsing orb – top right */}
        <div style={{
          position: 'absolute', right: '-120px', top: '-120px',
          width: '700px', height: '700px',
          background: 'radial-gradient(circle, rgba(232,96,28,0.14) 0%, transparent 65%)',
          borderRadius: '50%',
          animation: 'float 9s ease-in-out infinite',
        }} />

        {/* Secondary orb – bottom left */}
        <div style={{
          position: 'absolute', left: '-150px', bottom: '-80px',
          width: '550px', height: '550px',
          background: 'radial-gradient(circle, rgba(232,96,28,0.07) 0%, transparent 65%)',
          borderRadius: '50%',
          animation: 'float-reverse 11s ease-in-out 2s infinite',
        }} />

        {/* Outer rotating ring */}
        <div style={{
          position: 'absolute', right: '8%', top: '50%',
          width: '380px', height: '380px',
          border: '1px solid rgba(232,96,28,0.08)',
          borderRadius: '50%',
          marginTop: '-190px',
          animation: 'rotate-slow 40s linear infinite',
        }} />
        {/* Inner rotating ring */}
        <div style={{
          position: 'absolute', right: '8%', top: '50%',
          width: '240px', height: '240px',
          border: '1px solid rgba(232,96,28,0.13)',
          borderRadius: '50%',
          marginTop: '-120px', marginRight: '70px',
          animation: 'rotate-slow-reverse 25s linear infinite',
        }} />
        {/* Ring accent dot */}
        <div style={{
          position: 'absolute', right: 'calc(8% + 190px - 5px)', top: '50%',
          width: '10px', height: '10px',
          background: 'var(--color-orange)',
          borderRadius: '50%',
          marginTop: '-5px',
          animation: 'rotate-slow 40s linear infinite',
          transformOrigin: '-185px 0',
          boxShadow: '0 0 12px rgba(232,96,28,0.9)',
        }} />

        {/* Dot grid */}
        <svg
          style={{ position: 'absolute', right: '4%', top: '12%', opacity: 0.15 }}
          width="280" height="280" viewBox="0 0 280 280"
        >
          {[...Array(7)].map((_, r) =>
            [...Array(7)].map((_, c) => (
              <circle key={`${r}-${c}`} cx={c * 44 + 22} cy={r * 44 + 22} r="2.5" fill="#e8601c" />
            ))
          )}
        </svg>

        {/* Diagonal stripe overlay */}
        <svg style={{ position: 'absolute', right: 0, bottom: 0, opacity: 0.025 }} width="500" height="500" viewBox="0 0 500 500">
          {[...Array(8)].map((_, i) => (
            <line key={i} x1={i * 80 - 100} y1="0" x2={i * 80 + 300} y2="500" stroke="#fff" strokeWidth="50" />
          ))}
        </svg>
      </div>

      {/* ── Main content ── */}
      <div className="container" style={{ padding: '4rem 1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '740px' }}>

          {/* Badge */}
          <div
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              background: 'rgba(232,96,28,0.1)',
              border: '1px solid rgba(232,96,28,0.3)',
              borderRadius: '100px', padding: '0.4rem 1.1rem',
              marginBottom: '2rem',
              animation: anim(100),
            }}
          >
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: 'var(--color-orange)',
              animation: 'pulse-dot 2.2s ease-in-out infinite',
              flexShrink: 0,
            }} />
            <span style={{
              fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.72rem',
              letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--color-orange)',
            }}>
              Driven by Passion. United by Sport.
            </span>
          </div>

          {/* Headline – staggered lines */}
          <h1 style={{
            fontFamily: 'Montserrat, sans-serif', fontWeight: 900,
            fontSize: 'clamp(2.6rem, 6.5vw, 4.75rem)',
            lineHeight: 1.08, margin: '0 0 1.25rem', color: '#f1f5f9',
          }}>
            <span style={{ display: 'block', animation: anim(300) }}>KD Active</span>
            <span style={{ display: 'block', color: 'var(--color-orange)', animation: anim(500) }}>
              Twój partner
            </span>
            <span style={{ display: 'block', animation: anim(700) }}>w sporcie</span>
          </h1>

          {/* Sub */}
          <p style={{
            color: '#94a3b8', fontSize: '1.1rem', lineHeight: 1.65,
            margin: '0 0 0.85rem',
            animation: anim(900),
          }}>
            Sprzęt sportowy · Odzież klubowa · Organizacja turniejów i eventów
          </p>
          <p style={{
            fontFamily: 'Montserrat, sans-serif', fontWeight: 700,
            fontSize: '1.05rem', color: 'var(--color-cream)',
            margin: '0 0 2.5rem', fontStyle: 'italic',
            animation: anim(1050),
          }}>
            Twoja wizja – nasza realizacja.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', animation: anim(1200) }}>
            <Link to="/wycena" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.4rem' }}>
              Zamów wycenę
            </Link>
            <Link to="/kontakt" className="btn-outline" style={{ fontSize: '1rem', padding: '1rem 2.4rem' }}>
              Kontakt
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        color: '#475569', fontSize: '0.7rem', fontFamily: 'Montserrat, sans-serif',
        letterSpacing: '0.12em', textTransform: 'uppercase',
        animation: 'fadeIn 1s ease 1.8s both',
      }}>
        <span>Przewiń w dół</span>
        <svg
          width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2"
          style={{ animation: 'bounce-arrow 2.2s ease-in-out infinite' }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

/* ─── ABOUT ─── */
function AboutSection() {
  return (
    <section id="o-nas" className="section-pad" style={{ background: 'var(--color-navy)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Left – text */}
          <Animate animation="fadeInLeft">
            <div className="accent-line" />
            <h2 className="section-title" style={{ marginTop: 0, marginBottom: '1.5rem' }}>
              O <span>nas</span>
            </h2>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              KD Active to firma zajmująca się{' '}
              <strong style={{ color: '#f1f5f9' }}>kompleksową obsługą klubów sportowych</strong>,
              szkół, akademii, samorządów oraz klientów indywidualnych.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              Dostarczamy sprzęt sportowy, odzież klubową i reklamową, a także organizujemy
              turnieje, eventy sportowe oraz obozy.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: '2rem' }}>
              Dzięki współpracy z renomowanymi markami zapewniamy{' '}
              <strong style={{ color: '#f1f5f9' }}>najwyższą jakość usług i produktów</strong>.
            </p>
            <Link to="/oferta" className="btn-primary">Zobacz ofertę</Link>
          </Animate>

          {/* Right – stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { icon: '🏆', value: '100+', label: 'Zrealizowanych turniejów' },
              { icon: '👕', value: '500+', label: 'Zestawów odzieży' },
              { icon: '⚽', value: '50+', label: 'Obsługiwanych klubów' },
              { icon: '📍', value: 'PL', label: 'Zasięg ogólnopolski' },
            ].map((stat, i) => (
              <Animate key={stat.label} animation="scaleIn" delay={i * 0.12} style={{ height: '100%' }}>
                <div className="card" style={{ textAlign: 'center', height: '100%' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif', fontWeight: 900,
                    fontSize: '1.85rem', color: 'var(--color-orange)',
                  }}>
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.3rem' }}>
                    {stat.label}
                  </div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SERVICES ─── */
const services = [
  {
    icon: '⚽',
    title: 'Sprzęt sportowy',
    desc: 'Wyposażamy kluby, szkoły oraz akademie w profesjonalny sprzęt treningowy i meczowy. Piłki, bramki, znaczniki, płotki, drabinki koordynacyjne i wyposażenie obiektów.',
    link: '/oferta',
    accent: 'rgba(34,197,94,0.12)',
  },
  {
    icon: '👕',
    title: 'Odzież sportowa',
    desc: 'Kompletne kolekcje klubowe i treningowe z pełną personalizacją. Koszulki, dresy, kurtki, ortaliony, bluzy, torby oraz akcesoria z herbami i logotypami.',
    link: '/oferta',
    accent: 'rgba(59,130,246,0.12)',
  },
  {
    icon: '🏟️',
    title: 'Eventy sportowe',
    desc: 'Organizujemy turnieje, pikniki sportowe, dni sportu, festyny oraz wydarzenia integracyjne. Pełna obsługa organizacyjna od A do Z.',
    link: '/turnieje',
    accent: 'rgba(239,68,68,0.12)',
  },
  {
    icon: '🏕️',
    title: 'Obozy i campy',
    desc: 'Obozy sportowe i rekreacyjne dla dzieci, młodzieży oraz klubów sportowych. Kompleksowa organizacja pobytu, atrakcji i programu sportowego.',
    link: '/turnieje',
    accent: 'rgba(168,85,247,0.12)',
  },
];

function ServicesSection() {
  return (
    <section id="usługi" className="section-pad" style={{ background: 'var(--color-navy-light)' }}>
      <div className="container">
        <Animate animation="fadeInUp" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
          <h2 className="section-title">Nasze <span>usługi</span></h2>
          <p style={{ color: '#94a3b8', maxWidth: '560px', margin: '1rem auto 0', lineHeight: 1.7 }}>
            Kompleksowe wsparcie dla klubów sportowych, szkół i samorządów na każdym etapie
          </p>
        </Animate>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {services.map((s, i) => (
            <Animate key={s.title} animation="fadeInUp" delay={i * 0.11} style={{ height: '100%' }}>
              <Link to={s.link} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div className="card" style={{ height: '100%', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                  {/* Shimmer line on hover via pseudo – done with inline */}
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '14px',
                    background: s.accent,
                    border: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem', marginBottom: '1.25rem',
                  }}>
                    {s.icon}
                  </div>
                  <h3 style={{
                    fontFamily: 'Montserrat, sans-serif', fontWeight: 700,
                    color: '#f1f5f9', margin: '0 0 0.75rem', fontSize: '1.1rem',
                  }}>
                    {s.title}
                  </h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7, margin: '0 0 1.25rem', flex: 1 }}>
                    {s.desc}
                  </p>
                  <span style={{
                    color: 'var(--color-orange)', fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}>
                    Dowiedz się więcej →
                  </span>
                </div>
              </Link>
            </Animate>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PARTNERS ─── */
const localPartners = [
  { src: '/partner-orzel.jpg',          name: 'AS Orzeł Akademia Sportu', bg: '#fff' },
  { src: '/partner-dzpn.jpg',           name: 'Dolnośląski Związek Piłki Nożnej', bg: '#fff' },
  { src: '/partner-gmina.png',          name: 'Gmina Ząbkowice Śląskie', bg: '#fff' },
  { src: '/partner-przedborowianka.jpg',name: 'LKS Przedborowianka', bg: '#0d1520' },
  { src: '/partner-tarnovia.jpg',       name: 'Tarnovia', bg: '#fff' },
];

const brandNames = ['Keeza', 'Adidas', 'Nike', 'Puma', 'Under Armour', 'Yakimasport'];

function PartnersSection() {
  return (
    <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
      <div className="container">
        <Animate animation="fadeInUp" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
          <h2 className="section-title">Nasi <span>partnerzy</span></h2>
          <p style={{ color: '#94a3b8', marginTop: '0.75rem', fontSize: '0.95rem' }}>
            Kluby i instytucje, z którymi współpracujemy
          </p>
        </Animate>

        {/* Logo cards – real partner logos */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '1.25rem',
          marginBottom: '3rem',
        }}>
          {localPartners.map((p, i) => (
            <Animate key={p.name} animation="scaleIn" delay={i * 0.1}>
              <div
                style={{
                  width: '180px',
                  height: '200px',
                  background: p.bg,
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  transition: 'transform 0.25s, box-shadow 0.25s, border-color 0.25s',
                  cursor: 'default',
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px) scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.4)';
                  e.currentTarget.style.borderColor = 'rgba(232,96,28,0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                }}
              >
                <img
                  src={p.src}
                  alt={p.name}
                  loading="lazy"
                  style={{
                    width: '120px',
                    height: '120px',
                    objectFit: 'contain',
                    objectPosition: 'center',
                  }}
                />
                <span style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.65rem',
                  textAlign: 'center',
                  color: p.bg === '#fff' ? '#334155' : '#94a3b8',
                  letterSpacing: '0.03em',
                  lineHeight: 1.4,
                  maxWidth: '140px',
                }}>
                  {p.name}
                </span>
              </div>
            </Animate>
          ))}
        </div>

        {/* Brand name tags – equipment/clothing partners */}
        <Animate animation="fadeInUp" delay={0.2}>
          <p style={{
            textAlign: 'center',
            fontFamily: 'Montserrat, sans-serif', fontWeight: 700,
            fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em',
            color: '#475569', marginBottom: '1.25rem',
          }}>
            Partnerzy odzieżowi i sprzętowi
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            {brandNames.map((brand, i) => (
              <div
                key={brand}
                style={{
                  padding: '0.6rem 1.5rem',
                  background: 'var(--color-navy-light)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '6px',
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 800, fontSize: '0.82rem',
                  color: '#64748b', letterSpacing: '0.08em', textTransform: 'uppercase',
                  transition: 'color 0.2s, border-color 0.2s, transform 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#f1f5f9';
                  e.currentTarget.style.borderColor = 'rgba(232,96,28,0.4)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#64748b';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {brand}
              </div>
            ))}
          </div>
        </Animate>

        <Animate animation="fadeIn" delay={0.5} style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link
            to="/partnerzy"
            style={{
              color: 'var(--color-orange)', fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.05em',
              textTransform: 'uppercase', textDecoration: 'none',
            }}
          >
            Wszyscy partnerzy →
          </Link>
        </Animate>
      </div>
    </section>
  );
}

/* ─── CTA ─── */
function CtaSection() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #b03c0a 0%, #e8601c 50%, #f08030 100%)',
      backgroundSize: '200% 200%',
      animation: 'gradient-shift 8s ease infinite',
      padding: '5.5rem 1.5rem',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative circles */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', right: '-60px', top: '-60px',
          width: '300px', height: '300px',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', left: '-40px', bottom: '-40px',
          width: '200px', height: '200px',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '50%',
        }} />
      </div>

      <div className="container" style={{ position: 'relative' }}>
        <Animate animation="scaleIn">
          <h2 style={{
            fontFamily: 'Montserrat, sans-serif', fontWeight: 900,
            fontSize: 'clamp(1.8rem, 4.5vw, 3rem)',
            color: '#fff', margin: '0 0 1rem', textTransform: 'uppercase',
            textShadow: '0 2px 20px rgba(0,0,0,0.2)',
          }}>
            Gotowy na współpracę?
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.88)', fontSize: '1.1rem',
            margin: '0 0 2.5rem', maxWidth: '560px',
            marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.65,
          }}>
            Skontaktuj się z nami i zamów bezpłatną wycenę. Odpowiadamy w ciągu 24 godzin.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            <Link
              to="/wycena"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: '#fff', color: '#b03c0a',
                fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1rem',
                textTransform: 'uppercase', letterSpacing: '0.05em',
                padding: '1.05rem 2.5rem', borderRadius: '4px', textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)'; }}
            >
              Zamów wycenę
            </Link>
            <Link
              to="/kontakt"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: 'transparent', color: '#fff',
                fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem',
                textTransform: 'uppercase', letterSpacing: '0.05em',
                padding: '1.05rem 2.5rem', borderRadius: '4px', textDecoration: 'none',
                border: '2px solid rgba(255,255,255,0.75)',
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Napisz do nas
            </Link>
          </div>
        </Animate>
      </div>
    </section>
  );
}

