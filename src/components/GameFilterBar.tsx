import { Star } from 'lucide-react';
import { GAMES } from '../config/games';
import type { GameSlug } from '../types/esports';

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
    <div className="sticky top-16 z-30 border-b border-white/10 bg-[#232323]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-2.5">
          {/* All Games Tab */}
          <button
            type="button"
            onClick={() => onSelectGame('all')}
            className={`shrink-0 px-3.5 py-2 font-display text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              selectedGame === 'all'
                ? 'bg-[#FF005C] text-white'
                : 'bg-[#2D2D2D] text-[#EDEDED] hover:bg-[#383838]'
            }`}
          >
            Tous les jeux
          </button>

          {/* Individual Tier 1 Games (Gentle Mates sharp tabs + per-game accent) */}
          {GAMES.map((game) => {
            const isActive = selectedGame === game.slug;
            const isFav = isGameFavorite(game.slug);
            const count = matchCountsByGame[game.slug] ?? 0;

            return (
              <div
                key={game.slug}
                className="shrink-0 flex items-stretch border transition-all duration-200"
                style={{
                  backgroundColor: isActive ? game.accent : '#2D2D2D',
                  borderColor: isActive
                    ? game.accent
                    : isFav
                      ? `${game.accent}66`
                      : 'rgba(255,255,255,0.08)',
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectGame(game.slug)}
                  className="flex items-center gap-2 px-3 py-2 font-display text-sm font-bold uppercase tracking-wider cursor-pointer"
                  style={{
                    color: isActive ? game.accentText : '#EDEDED',
                  }}
                >
                  <span
                    className="h-2 w-2 shrink-0"
                    style={{
                      backgroundColor: isActive ? game.accentText : game.accent,
                    }}
                  />
                  <span>{game.name}</span>
                  <span
                    className="text-[11px] font-semibold tabular-nums opacity-75"
                  >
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
                  className="flex items-center justify-center border-l px-2 transition hover:bg-black/20 cursor-pointer"
                  style={{
                    borderColor: isActive
                      ? 'rgba(0,0,0,0.18)'
                      : 'rgba(255,255,255,0.08)',
                  }}
                >
                  <Star
                    className="h-3.5 w-3.5 transition-transform active:scale-90"
                    style={{
                      color: isFav
                        ? isActive
                          ? game.accentText
                          : '#FFC400'
                        : isActive
                          ? game.accentText
                          : '#9E9E9E',
                      fill: isFav
                        ? isActive
                          ? game.accentText
                          : '#FFC400'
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
