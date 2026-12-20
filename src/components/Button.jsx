import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-[#9B1D0A] text-white hover:bg-[#7D1607] shadow-sm shadow-[#9B1D0A]/20 focus-visible:ring-[#9B1D0A]',
  secondary:
    'bg-[#1E1B18] text-white hover:bg-[#352F2A] shadow-sm focus-visible:ring-[#1E1B18]',
  outline:
    'border border-[#9B1D0A]/30 bg-white text-[#9B1D0A] hover:bg-[#FDF5F3] hover:border-[#9B1D0A] focus-visible:ring-[#9B1D0A]',
  ghost:
    'bg-transparent text-[#4A433E] hover:bg-[#F9F2E7] hover:text-[#9B1D0A] focus-visible:ring-[#9B1D0A]',
  cream:
    'bg-[#FFFBF5] text-[#9B1D0A] hover:bg-[#F9F2E7] shadow-sm focus-visible:ring-white',
  amber:
    'bg-[#D97706] text-white hover:bg-[#B45309] shadow-sm focus-visible:ring-[#D97706]',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs font-semibold gap-1.5',
  md: 'px-5 py-2.5 text-sm font-semibold gap-2',
  lg: 'px-6 py-3.5 text-sm sm:text-base font-semibold gap-2',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to = '',
  href = '',
  type = 'button',
  className = '',
  isFullWidth = false,
  isDisabled = false,
  onClick,
  ...rest
}) {
  const baseClass =
    'inline-flex items-center justify-center rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const composedClass = [
    baseClass,
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    isFullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={composedClass} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={composedClass}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={composedClass}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
