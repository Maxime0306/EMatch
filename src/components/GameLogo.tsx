import type { GameSlug } from '../types/esports';

interface GameLogoProps {
  game: GameSlug;
  className?: string;
}

export function GameLogo({ game, className = 'h-4 w-4' }: GameLogoProps) {
  switch (game) {
    case 'valorant':
      // Iconic Valorant V-slash mark
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M2 4.5v7.15c0 .3.12.58.33.79l7.52 7.56c.22.22.58.06.58-.25v-5.73c0-.28-.11-.55-.31-.75L2.6 4.25C2.36 4.01 2 4.18 2 4.5zm20 0v7.15c0 .3-.12.58-.33.79l-3.92 3.94a.35.35 0 0 1-.5-.01l-2.4-2.42a.36.36 0 0 1 0-.5l6.55-9.2c.24-.24.6-.07.6.25z" />
        </svg>
      );

    case 'lol':
      // Iconic League of Legends stylized "L" crest
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M5.5 2.5h5.2v1.8L9.6 5.4v12.4h6.8l2.1-2.4V21H5.5v-1.8l1.2-1.2V5.4L5.5 4.3V2.5z" />
          <path d="M12.3 6.2a6.4 6.4 0 0 1 6.7 6.4c0 1.4-.45 2.7-1.2 3.75l-1.5-1.5a4.35 4.35 0 0 0-4-6.55V6.2z" opacity="0.7" />
        </svg>
      );

    case 'cs2':
      // Iconic Counter-Strike 2 bold tactical badge / crosshair-2
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M2.5 7.2C2.5 5.4 3.9 4 5.8 4h5.4v2.6H6.1c-.6 0-1 .4-1 1v8.8c0 .6.4 1 1 1h5.1V20H5.8c-1.9 0-3.3-1.4-3.3-3.2V7.2z" />
          <path d="M13 4h6.1c1.4 0 2.4.9 2.4 2.2v3.1c0 1.2-.7 2-2.1 2.5l-3.8 1.5c-.6.2-.9.6-.9 1.2v2.9h6.8V20H12.2v-5.7c0-1.4.8-2.4 2.2-2.9l3.7-1.4c.5-.2.8-.5.8-1V7.1c0-.4-.3-.6-.7-.6H13V4z" />
        </svg>
      );

    case 'rl':
      // Iconic Rocket League shield + supersonic car silhouette
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2L3.5 5.2v6.6c0 5.1 3.6 9.6 8.5 10.7 4.9-1.1 8.5-5.6 8.5-10.7V5.2L12 2zm0 2.3l6.3 2.4v5.1c0 3.9-2.6 7.4-6.3 8.4-3.7-1-6.3-4.5-6.3-8.4V6.7L12 4.3z" />
          <path d="M7.5 13.5l2.2-3.2h4.6l2.2 3.2h-1.8a1.4 1.4 0 1 1-2.8 0h-1.8a1.4 1.4 0 1 1-2.6 0z" />
        </svg>
      );

    case 'cod':
      // Iconic Call of Duty tactical chevron/wing emblem
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3l9.5 5.5v3.2L12 6.2 2.5 11.7V8.5L12 3zm0 5.6l9.5 5.5v3.2L12 11.8l-9.5 5.5v-3.2L12 8.6zm0 5.6l5.8 3.4L12 21l-5.8-3.4 5.8-3.4z" />
        </svg>
      );

    case 'dota2':
      // Iconic Dota 2 river & ancient triangles emblem
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M3 3h18v18H3V3zm2.6 2.6v3.2l9.6 9.6h3.2v-3.2L8.8 5.6H5.6zm0 8.5v4.3h4.3l-4.3-4.3zm12.8-8.5h-4.3l4.3 4.3V5.6z" />
        </svg>
      );

    case 'r6':
      // Iconic Rainbow Six Siege "6" tactical emblem
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16.8 3H9.5C6.9 3 5 4.9 5 7.5v9C5 19.1 6.9 21 9.5 21h5c2.6 0 4.5-1.9 4.5-4.5v-3.2c0-2.4-1.8-4.2-4.3-4.2H9.2V7.4c0-.6.5-1.1 1.1-1.1h6.5V3zM9.2 12.6h4.9c.7 0 1.2.5 1.2 1.2v2.4c0 .7-.5 1.2-1.2 1.2H10.4c-.7 0-1.2-.5-1.2-1.2v-3.6z" />
        </svg>
      );
  }
}
