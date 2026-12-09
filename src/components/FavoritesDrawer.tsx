import { useMemo, useState } from 'react';
import { Search, Star, Trash2, X } from 'lucide-react';
import { GAMES } from '../config/games';
import type { GameSlug, MatchTeam } from '../types/esports';
import { GameLogo } from './GameLogo';
import { TeamLogo } from './TeamLogo';

interface FavoritesDrawerProps {
  open: boolean;
  onClose: () => void;
  allTeams: MatchTeam[];
  favoriteGames: GameSlug[];
  favoriteTeams: number[];
  onToggleGameFavorite: (slug: GameSlug) => void;
  onToggleTeamFavorite: (teamId: number) => void;
  onClearFavorites: () => void;
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
}

export function FavoritesDrawer({
  open,
  onClose,
  allTeams,
  favoriteGames,
  favoriteTeams,
  onToggleGameFavorite,
  onToggleTeamFavorite,
  onClearFavorites,
  onlyFavorites,
  onToggleOnlyFavorites,
}: FavoritesDrawerProps) {
  const [teamQuery, setTeamQuery] = useState('');

  const filteredTeams = useMemo(() => {
    const q = teamQuery.trim().toLowerCase();
    const sorted = [...allTeams].sort((a, b) => {
      const aFav = favoriteTeams.includes(a.id) ? 0 : 1;
      const bFav = favoriteTeams.includes(b.id) ? 0 : 1;
      if (aFav !== bFav) return aFav - bFav;
      return a.name.localeCompare(b.name);
    });
    if (!q) return sorted;
    return sorted.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.acronym.toLowerCase().includes(q)
    );
  }, [allTeams, favoriteTeams, teamQuery]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Gérer mes favoris"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-black/15 bg-white shadow-2xl dark:border-white/15 dark:bg-[#121212]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 bg-[#F7F7F8] px-5 py-4 dark:border-white/10 dark:bg-[#1A1A1A]">
          <h2 className="font-display text-2xl font-extrabold uppercase tracking-wider text-zinc-900 dark:text-[#F6F8F4]">
            MES <span className="text-[#FF005C]">FAVORIS</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="rounded-md border border-black/15 bg-white p-2 text-zinc-500 transition hover:text-zinc-900 dark:border-white/15 dark:bg-[#232323] dark:text-[#9E9E9E] dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Active Filter Toggle */}
          <div className="flex items-center justify-between rounded-md border border-black/10 bg-[#F7F7F8] p-3.5 dark:border-white/10 dark:bg-[#1A1A1A]">
            <p className="text-sm font-semibold text-zinc-900 dark:text-[#F6F8F4]">
              Uniquement mes favoris
            </p>
            <button
              type="button"
              onClick={onToggleOnlyFavorites}
              className={`relative h-6 w-11 rounded-full transition cursor-pointer ${
                onlyFavorites ? 'bg-[#FF005C]' : 'bg-zinc-300 dark:bg-[#2D2D2D]'
              }`}
              aria-pressed={onlyFavorites}
            >
              <span
                className={`block h-5 w-5 translate-y-0.5 rounded-full bg-white transition-transform ${
                  onlyFavorites ? 'translate-x-5.5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Favorite Games Section */}
          <div>
            <h3 className="mb-2.5 font-display text-lg font-bold uppercase tracking-wider text-zinc-900 dark:text-[#F6F8F4]">
              Jeux ({favoriteGames.length})
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {GAMES.map((game) => {
                const isFav = favoriteGames.includes(game.slug);
                return (
                  <button
                    key={game.slug}
                    type="button"
                    onClick={() => onToggleGameFavorite(game.slug)}
                    className={`flex items-center justify-between gap-2 rounded-sm border px-3 py-2.5 text-left transition cursor-pointer ${
                      isFav
                        ? ''
                        : 'border-black/10 bg-[#F7F7F8] hover:bg-zinc-100 dark:border-white/10 dark:bg-[#1A1A1A] dark:hover:bg-[#232323]'
                    }`}
                    style={{
                      backgroundColor: isFav ? `${game.accent}1F` : undefined,
                      borderColor: isFav ? game.accent : undefined,
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span style={{ color: game.accent }}>
                        <GameLogo game={game.slug} className="h-4 w-4 shrink-0" />
                      </span>
                      <span className="truncate text-xs font-semibold text-zinc-900 dark:text-[#F6F8F4]">
                        {game.name}
                      </span>
                    </div>
                    <Star
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isFav
                          ? 'fill-amber-400 text-amber-500 dark:fill-[#FFC400] dark:text-[#FFC400]'
                          : 'text-zinc-400 dark:text-[#6A6A6A]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Favorite Teams Section */}
          <div>
            <h3 className="mb-2.5 font-display text-lg font-bold uppercase tracking-wider text-zinc-900 dark:text-[#F6F8F4]">
              Équipes ({favoriteTeams.length})
            </h3>

            <div className="relative mb-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-[#9E9E9E]" />
              <input
                type="text"
                value={teamQuery}
                onChange={(e) => setTeamQuery(e.target.value)}
                placeholder="Rechercher une équipe..."
                className="w-full rounded-md border border-black/10 bg-[#F7F7F8] py-2 pl-9 pr-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-[#FF005C] focus:outline-none dark:border-white/10 dark:bg-[#1A1A1A] dark:text-[#F6F8F4] dark:placeholder-[#6A6A6A]"
              />
            </div>

            <div className="space-y-1.5">
              {filteredTeams.map((team) => {
                const isFav = favoriteTeams.includes(team.id);
                return (
                  <button
                    key={team.id}
                    type="button"
                    onClick={() => onToggleTeamFavorite(team.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-sm border px-3 py-2 text-left transition cursor-pointer ${
                      isFav
                        ? 'border-[#FF005C]/60 bg-[#FF005C]/10'
                        : 'border-black/[0.08] bg-[#F7F7F8] hover:border-black/20 hover:bg-zinc-100 dark:border-white/[0.07] dark:bg-[#1A1A1A] dark:hover:border-white/20 dark:hover:bg-[#232323]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <TeamLogo
                        name={team.name}
                        acronym={team.acronym}
                        logo={team.logo}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-zinc-900 dark:text-[#F6F8F4]">
                          {team.name}
                        </span>
                        <span className="block text-[10px] uppercase tracking-wider text-zinc-500 dark:text-[#9E9E9E]">
                          {team.acronym}
                          {team.location ? ` • ${team.location}` : ''}
                        </span>
                      </div>
                    </div>
                    <Star
                      className={`h-4 w-4 shrink-0 ${
                        isFav
                          ? 'fill-amber-400 text-amber-500 dark:fill-[#FFC400] dark:text-[#FFC400]'
                          : 'text-zinc-400 dark:text-[#6A6A6A]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-black/10 bg-[#F7F7F8] px-5 py-3.5 dark:border-white/10 dark:bg-[#1A1A1A]">
          <button
            type="button"
            onClick={onClearFavorites}
            disabled={favoriteGames.length === 0 && favoriteTeams.length === 0}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition hover:text-[#FF0224] disabled:opacity-40 dark:text-[#9E9E9E] cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Tout effacer</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#FF005C] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EE3694] cursor-pointer"
          >
            Valider
          </button>
        </div>
      </aside>
    </div>
  );
}
