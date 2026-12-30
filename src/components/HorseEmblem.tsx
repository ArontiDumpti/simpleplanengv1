import { useState } from 'react';

interface HorseEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
};

export function HorseEmblem({ size = 'sm', className = '' }: HorseEmblemProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-full bg-slate-900 ring-1 ring-slate-900/10 shrink-0 flex items-center justify-center ${SIZE_MAP[size]} ${className}`}
    >
      {!failed ? (
        <img
          src="/assets/aistudio/image_e8c3a50d.png"
          alt="Emblema de Equus Planea"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover scale-[1.52]"
        />
      ) : (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5 text-white"
        >
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 22c1-5 2-8 5-10l2-2 1 3 3 5-2 2-3-1-1 4-5-1z"
            fill="currentColor"
          />
        </svg>
      )}
    </div>
  );
}
