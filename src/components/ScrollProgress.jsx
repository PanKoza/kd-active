import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const total = scrollHeight - clientHeight;
      setProgress(total > 0 ? (scrollTop / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 9999,
        height: '3px',
        background: 'rgba(255,255,255,0.05)',
        pointerEvents: 'none',
      }}
    >
      <div style={{
        height: '100%',
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #c94f10, #e8601c, #f97b35)',
        transition: 'width 0.08s linear',
        borderRadius: '0 2px 2px 0',
        boxShadow: '0 0 8px rgba(232,96,28,0.8)',
      }} />
    </div>
  );
}
