import { Badge } from './Badge';

export function SectionHeading({
  eyebrow = '',
  title,
  description = '',
  align = 'center',
  isDark = false,
  className = '',
}) {
  const alignClass =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto max-w-3xl';

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow && (
        <Badge tone={isDark ? 'light' : 'brand'}>{eyebrow}</Badge>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight ${
          isDark ? 'text-white' : 'text-[#1E1B18]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
            isDark ? 'text-[#F9F2E7]/85' : 'text-[#4A433E]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
