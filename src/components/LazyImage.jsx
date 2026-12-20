import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export function LazyImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  isEager = false,
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#F9F2E7] text-[#78716C] p-6 ${containerClassName}`}
      >
        <ImageOff className="h-6 w-6 text-[#9B1D0A]" />
        <span className="text-xs font-medium text-center">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F9F2E7] ${containerClassName}`}>
      {!isLoaded && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#F9F2E7] via-[#EFE2CE] to-[#F9F2E7]"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={isEager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={isEager ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasFailed(true)}
        className={`transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
        } ${className}`}
      />
    </div>
  );
}
