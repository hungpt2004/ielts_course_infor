import { useInView } from '../hooks/useInView';

export function RevealSection({
  children,
  className = '',
  delayMs = 0,
  isLazyMount = false,
  placeholderHeightClass = 'min-h-[260px]',
}) {
  const { ref, isInView } = useInView({
    threshold: 0.05,
    rootMargin: isLazyMount ? '240px 0px' : '60px 0px',
    triggerOnce: true,
  });

  if (isLazyMount && !isInView) {
    return (
      <div
        ref={ref}
        className={`${placeholderHeightClass} w-full flex items-center justify-center ${className}`}
        aria-hidden="true"
      >
        <div className="h-8 w-8 rounded-full border-2 border-[#EFE2CE] border-t-[#9B1D0A] animate-spin" />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}
