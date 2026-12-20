const TONE_CLASSES = {
  brand: 'bg-[#FCE9E5] text-[#821708] border-[#9B1D0A]/15',
  brandSolid: 'bg-[#9B1D0A] text-white border-[#9B1D0A]',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  emerald: 'bg-teal-50 text-teal-800 border-teal-200',
  cream: 'bg-[#F9F2E7] text-[#6B1105] border-[#E7D3B6]',
  neutral: 'bg-stone-100 text-stone-700 border-stone-200',
  light: 'bg-white/15 text-white border-white/25',
};

export function Badge({ children, tone = 'brand', className = '' }) {
  const toneClass = TONE_CLASSES[tone] || TONE_CLASSES.brand;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
