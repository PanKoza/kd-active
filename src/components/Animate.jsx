import { useInView } from '../hooks/useInView';

const initialMap = {
  fadeInUp:    { opacity: 0, transform: 'translateY(45px)' },
  fadeInDown:  { opacity: 0, transform: 'translateY(-35px)' },
  fadeInLeft:  { opacity: 0, transform: 'translateX(-60px)' },
  fadeInRight: { opacity: 0, transform: 'translateX(60px)' },
  scaleIn:     { opacity: 0, transform: 'scale(0.85)' },
  fadeIn:      { opacity: 0, transform: 'none' },
};

const visibleMap = {
  fadeInUp:    { opacity: 1, transform: 'translateY(0)' },
  fadeInDown:  { opacity: 1, transform: 'translateY(0)' },
  fadeInLeft:  { opacity: 1, transform: 'translateX(0)' },
  fadeInRight: { opacity: 1, transform: 'translateX(0)' },
  scaleIn:     { opacity: 1, transform: 'scale(1)' },
  fadeIn:      { opacity: 1, transform: 'none' },
};

export default function Animate({
  children,
  animation = 'fadeInUp',
  delay = 0,
  duration = 0.7,
  threshold = 0.1,
  style = {},
}) {
  const [ref, inView] = useInView({ threshold });
  const current = inView ? visibleMap[animation] : initialMap[animation];

  return (
    <div
      ref={ref}
      style={{
        ...current,
        transition: `opacity ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s, transform ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s`,
        willChange: inView ? 'auto' : 'opacity, transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
