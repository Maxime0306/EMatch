import { Star } from 'lucide-react';
import { GAMES } from '../config/games';
import type { GameSlug } from '../types/esports';
import { GameLogo } from './GameLogo';

interface GameFilterBarProps {
  selectedGame: GameSlug | 'all';
  onSelectGame: (game: GameSlug | 'all') => void;
  matchCountsByGame: Record<string, number>;
  isGameFavorite: (slug: GameSlug) => boolean;
  onToggleGameFavorite: (slug: GameSlug) => void;
}

export function GameFilterBar({
  selectedGame,
  onSelectGame,
  matchCountsByGame,
  isGameFavorite,
  onToggleGameFavorite,
}: GameFilterBarProps) {
  return (
    <div className="sticky top-14 z-30 border-b border-black/10 bg-[#F4F4F6]/95 backdrop-blur-md dark:border-white/10 dark:bg-[#232323]/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-2.5">
          {/* All Games Tab */}
          <button
            type="button"
            onClick={() => onSelectGame('all')}
            className={`shrink-0 px-3.5 py-2 font-display text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              selectedGame === 'all'
                ? 'bg-[#FF005C] text-white'
                : 'border border-black/10 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-white/10 dark:bg-[#2D2D2D] dark:text-[#EDEDED] dark:hover:bg-[#383838]'
            }`}
          >
            Tous les jeux
          </button>

          {/* Individual Tier 1 Games with real SVG logos */}
          {GAMES.map((game) => {
            const isActive = selectedGame === game.slug;
            const isFav = isGameFavorite(game.slug);
            const count = matchCountsByGame[game.slug] ?? 0;

            return (
              <div
                key={game.slug}
                className={`shrink-0 flex items-stretch border transition-all duration-200 ${
                  isActive
                    ? ''
                    : 'bg-white text-zinc-900 hover:bg-zinc-50 dark:bg-[#2D2D2D] dark:text-[#EDEDED] dark:hover:bg-[#383838]'
                }`}
                style={{
                  backgroundColor: isActive ? game.accent : undefined,
                  borderColor: isActive
                    ? game.accent
                    : isFav
                      ? game.accent
                      : undefined,
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectGame(game.slug)}
                  className="flex items-center gap-2 px-3 py-2 font-display text-sm font-bold uppercase tracking-wider cursor-pointer"
                  style={{
                    color: isActive ? game.accentText : undefined,
                  }}
                >
                  <span
                    style={{
                      color: isActive ? game.accentText : game.accent,
                    }}
                  >
                    <GameLogo game={game.slug} className="h-4 w-4 shrink-0" />
                  </span>
                  <span>{game.name}</span>
                  <span className="text-[11px] font-semibold tabular-nums opacity-70">
                    ({count})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleGameFavorite(game.slug);
                  }}
                  title={
                    isFav
                      ? `Retirer ${game.name} des favoris`
                      : `Ajouter ${game.name} aux favoris`
                  }
                  aria-label={`Favori ${game.name}`}
                  className={`flex items-center justify-center border-l px-2 transition cursor-pointer ${
                    isActive
                      ? 'border-black/20 hover:bg-black/15'
                      : 'border-black/10 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10'
                  }`}
                >
                  <Star
                    className="h-3.5 w-3.5 transition-transform active:scale-90"
                    style={{
                      color: isFav
                        ? isActive
                          ? game.accentText
                          : '#EAB308'
                        : isActive
                          ? game.accentText
                          : '#9E9E9E',
                      fill: isFav
                        ? isActive
                          ? game.accentText
                          : '#EAB308'
                        : 'none',
                    }}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
