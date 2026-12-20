import { useEffect } from 'react';

/**
 * Trigger callback when user clicks outside the referenced element.
 * @param {React.RefObject<HTMLElement>} ref
 * @param {() => void} onOutsideClick
 */
export function useClickOutside(ref, onOutsideClick) {
  useEffect(() => {
    const handleMouseDown = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      onOutsideClick();
    };

    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [ref, onOutsideClick]);
}
