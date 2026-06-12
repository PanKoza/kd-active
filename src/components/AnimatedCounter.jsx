import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

export default function AnimatedCounter({ value, duration = 1800 }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const [displayed, setDisplayed] = useState('');

  const match = String(value).match(/^(\d+)(.*)$/);
  const isNumeric = !!match;
  const target = isNumeric ? parseInt(match[1]) : 0;
  const suffix = isNumeric ? match[2] : '';

  useEffect(() => {
    if (!isNumeric) {
      setDisplayed(value);
      return;
    }
    if (!inView) {
      setDisplayed('0' + suffix);
      return;
    }
    let startTime = null;
    const raf = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplayed(Math.round(eased * target) + suffix);
      if (progress < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [inView, isNumeric, target, suffix, duration, value]);

  return <span ref={ref}>{displayed || (isNumeric ? '0' + suffix : value)}</span>;
}
