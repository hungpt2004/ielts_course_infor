import { useEffect } from 'react';
import { X } from 'lucide-react';

export function Modal({ isOpen, title, subtitle = '', onClose, maxWidthClass = 'max-w-2xl', children }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`animate-modal-pop relative w-full ${maxWidthClass} my-auto rounded-3xl bg-white shadow-2xl border border-[#F2E4CE] overflow-hidden`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F2E4CE] bg-[#FFFBF5] px-6 py-5">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1E1B18]">{title}</h3>
            {subtitle && <p className="mt-1 text-xs sm:text-sm text-[#78716C]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#78716C] hover:bg-[#FCE9E5] hover:text-[#9B1D0A] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
