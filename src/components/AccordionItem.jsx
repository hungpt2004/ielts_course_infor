import { ChevronDown } from 'lucide-react';

export function AccordionItem({
  title,
  subtitle = '',
  badge = '',
  icon = null,
  isOpen,
  onToggle,
  children,
}) {
  return (
    <div className="rounded-2xl border border-[#EFE2CE] bg-white transition-shadow duration-200 hover:shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-[#FFFBF5] transition-colors"
      >
        <div className="flex items-start gap-3.5 min-w-0">
          {icon && (
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDF5F3] text-[#9B1D0A]">
              {icon}
            </span>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-bold text-[#1E1B18]">{title}</span>
              {badge && (
                <span className="rounded-full bg-[#F9F2E7] px-2.5 py-0.5 text-xs font-semibold text-[#821708]">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="mt-0.5 text-xs sm:text-sm text-[#78716C]">{subtitle}</p>
            )}
          </div>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#78716C] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#9B1D0A]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-t border-[#F4EAE0] bg-[#FFFDF9] px-5 py-4 text-sm text-[#4A433E]">
          {children}
        </div>
      )}
    </div>
  );
}
