import { useState } from 'react';
import SEO from '../components/SEO';

const faqs = [
  {
    q: 'Jaki jest minimalny czas realizacji zamówienia?',
    a: 'Standardowy czas realizacji zamówienia na odzież sportową z personalizacją wynosi 14–21 dni roboczych. W przypadku pilnych zamówień prosimy o kontakt – postaramy się znaleźć rozwiązanie.',
  },
  {
    q: 'Czy można zamówić pojedyncze sztuki odzieży?',
    a: 'Minimalna ilość zamówienia dla odzieży z personalizacją (nadrukiem/haftem) wynosi zazwyczaj 10–15 szt. dla jednego wzoru. W przypadku zakupów bez personalizacji brak ograniczeń.',
  },
  {
    q: 'Czy oferujecie wizualizacje przed realizacją?',
    a: 'Tak! Do każdego zamówienia odzieży tworzymy bezpłatną wizualizację 2D/3D, którą wysyłamy do akceptacji przed startem produkcji.',
  },
  {
    q: 'Jakie metody personalizacji stosujecie?',
    a: 'Stosujemy sublimację, flokowanie, sitodruk, haft komputerowy oraz nadruk DTF. Dobór metody zależy od materiału i efektu, jaki chcesz osiągnąć.',
  },
  {
    q: 'Czy organizujecie turnieje poza Ząbkowicami Śląskimi?',
    a: 'Tak, obsługujemy wydarzenia na terenie całej Polski. Posiadamy doświadczenie w organizacji turniejów w różnych miastach i regionach.',
  },
  {
    q: 'Jak zamówić wycenę na sprzęt sportowy?',
    a: 'Możesz skorzystać z formularza „Zamów wycenę", napisać na kdactive.biuro@gmail.com lub zadzwonić pod numer 695-165-705 (sprzęt i odzież) lub 537-203-050 (turnieje i eventy).',
  },
  {
    q: 'Czy wystawiacie faktury VAT?',
    a: 'Tak, wystawiamy faktury VAT. Nasze dane: K&D Active Damian Cupiał, NIP: 8871830803, REGON: 541968990, adres: Rynek 34/2, 57-200 Ząbkowice Śląskie.',
  },
  {
    q: 'Jak wygląda współpraca w ramach Programu Klub?',
    a: 'Program Klub to dedykowana oferta dla klubów sportowych obejmująca preferencyjne warunki na odzież, sprzęt oraz organizację eventów. Szczegóły znajdziesz na stronie Programu Klub.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <SEO
        title="FAQ – Często zadawane pytania"
        description="Odpowiedzi na najczęstsze pytania dotyczące oferty KD Active: odzież sportowa, sprzęt, turnieje, czas realizacji, personalizacja i faktury."
        canonical="/faq"
      />

      <div style={{ paddingTop: '70px', background: 'linear-gradient(180deg, #080f1a 0%, var(--color-navy) 100%)', padding: '8rem 1.5rem 4rem' }}>
        <div className="container">
          <div className="accent-line" />
          <h1 className="section-title">Często zadawane <span>pytania</span></h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7, marginTop: '1rem' }}>
            Nie znalazłeś odpowiedzi? Skontaktuj się z nami bezpośrednio.
          </p>
        </div>
      </div>

      <section className="section-pad" style={{ background: 'var(--color-navy)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{
                background: 'var(--color-navy-light)',
                border: open === i ? '1px solid rgba(232,96,28,0.4)' : '1px solid rgba(255,255,255,0.07)',
                borderRadius: '8px', overflow: 'hidden', transition: 'border-color 0.2s',
              }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: '1.25rem 1.5rem', textAlign: 'left',
                  }}
                >
                  <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#f1f5f9', paddingRight: '1rem', lineHeight: 1.4 }}>
                    {faq.q}
                  </span>
                  <span style={{
                    color: 'var(--color-orange)', flexShrink: 0, fontSize: '1.25rem',
                    transform: open === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.2s',
                  }}>
                    +
                  </span>
                </button>

                {open === i && (
                  <div style={{ padding: '0 1.5rem 1.25rem', color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8 }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
