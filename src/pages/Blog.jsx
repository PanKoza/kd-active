import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const posts = [
  {
    slug: 'jak-wybrac-komplet-meczowy',
    title: 'Jak wybrać komplet meczowy?',
    date: '2025-03-10',
    category: 'Odzież',
    excerpt: 'Wybór kompletu meczowego to ważna decyzja dla każdego klubu. Podpowiadamy, na co zwrócić uwagę przy zamawianiu strojów – od materiałów po personalizację.',
    readTime: '4 min',
  },
  {
    slug: 'organizacja-turnieju-krok-po-kroku',
    title: 'Organizacja turnieju krok po kroku',
    date: '2025-02-20',
    category: 'Turnieje',
    excerpt: 'Jak zorganizować udany turniej piłkarski? Poznaj nasze sprawdzone podejście – od planowania harmonogramu, przez obsługę biura zawodów, po oprawę medialną.',
    readTime: '6 min',
  },
  {
    slug: 'nowosci-sprzetowe-2025',
    title: 'Nowości sprzętowe 2025',
    date: '2025-01-15',
    category: 'Sprzęt',
    excerpt: 'Nowy rok przynosi nowy sprzęt. Sprawdź, co pojawiło się w naszej ofercie – nowe piłki, bramki przenośne, drabinki koordynacyjne i sprzęt treningowy.',
    readTime: '3 min',
  },
  {
    slug: 'relacja-europark-cup',
    title: 'Relacja z Europark Cup',
    date: '2024-12-10',
    category: 'Eventy',
    excerpt: 'Podsumowanie jednego z największych turniejów w naszym kalendarzu. Ponad 20 drużyn, 3 dni rywalizacji i niezapomniane emocje – zobaczcie jak to wyglądało!',
    readTime: '5 min',
  },
];

const categoryColors = {
  Odzież: '#1a2a3f',
  Turnieje: '#2a1a1f',
  Sprzęt: '#1a3a1f',
  Eventy: '#2a2a1a',
};

export default function Blog() {
  return (
    <>
      <SEO
        title="Aktualności i Blog"
        description="Blog KD Active: aktualności, porady sportowe, relacje z eventów, nowości sprzętowe i wskazówki dla klubów sportowych."
        canonical="/blog"
      />

      <div style={{ paddingTop: '70px', background: 'linear-gradient(180deg, #080f1a 0%, var(--color-navy) 100%)', padding: '8rem 1.5rem 4rem' }}>
        <div className="container">
          <div className="accent-line" />
          <h1 className="section-title">Blog <span>i Aktualności</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7, marginTop: '1rem' }}>
            Porady, relacje z wydarzeń, nowości produktowe i wszystko co dzieje się w KD Active.
          </p>
        </div>
      </div>

      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.75rem' }}>
            {posts.map((post) => (
              <article key={post.slug} className="card" style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }}>
                {/* Category badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{
                    background: categoryColors[post.category] || 'var(--color-navy-mid)',
                    color: 'var(--color-orange)', fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.1em',
                    textTransform: 'uppercase', padding: '0.25rem 0.6rem', borderRadius: '4px',
                  }}>
                    {post.category}
                  </span>
                  <span style={{ color: '#475569', fontSize: '0.75rem' }}>{post.readTime} czytania</span>
                </div>

                <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#f1f5f9', margin: '0 0 0.75rem', lineHeight: 1.4 }}>
                  {post.title}
                </h2>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.7, margin: '0 0 1.25rem', flex: 1 }}>
                  {post.excerpt}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1rem' }}>
                  <span style={{ color: '#475569', fontSize: '0.75rem' }}>
                    {new Date(post.date).toLocaleDateString('pl-PL', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                  <span style={{ color: 'var(--color-orange)', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    Czytaj →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
