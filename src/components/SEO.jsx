import { useEffect } from 'react';

export default function SEO({ title, description, canonical }) {
  useEffect(() => {
    document.title = title ? `${title} | KD Active` : 'KD Active – Sprzęt Sportowy, Odzież Klubowa, Turnieje';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) metaDesc.setAttribute('content', description);
    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag && canonical) canonicalTag.setAttribute('href', `https://kdactive.pl${canonical}`);
  }, [title, description, canonical]);
  return null;
}
