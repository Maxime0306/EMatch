import { useState } from 'react';
import { getTeamAccentColor } from '../utils/formatters';

interface TeamLogoProps {
  name: string;
  acronym: string;
  logo: string | null;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-11 w-11 text-xs',
  lg: 'h-14 w-14 text-sm',
};

export function TeamLogo({ name, acronym, logo, size = 'md' }: TeamLogoProps) {
  const [imgError, setImgError] = useState(false);
  const accent = getTeamAccentColor(name);
  const sizeClass = SIZE_CLASSES[size];

  if (logo && !imgError) {
    return (
      <div
        className={`${sizeClass} shrink-0 flex items-center justify-center border border-black/10 bg-white p-1.5 overflow-hidden dark:border-white/10 dark:bg-[#232323]`}
      >
        <img
          src={logo}
          alt={name}
          onError={() => setImgError(true)}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 relative flex items-center justify-center font-display font-extrabold uppercase tracking-wider border overflow-hidden select-none text-zinc-900 dark:text-[#F6F8F4]`}
      style={{
        backgroundColor: `${accent}18`,
        borderColor: `${accent}55`,
      }}
      title={name}
    >
      <span
        className="absolute inset-x-0 bottom-0 h-[2px]"
        style={{ backgroundColor: accent }}
      />
      <span>{acronym.slice(0, 4)}</span>
    </div>
  );
}
