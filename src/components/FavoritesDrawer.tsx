import { useMemo, useState } from 'react';
import { Search, Star, Trash2, X } from 'lucide-react';
import { GAMES } from '../config/games';
import type { GameSlug, MatchTeam } from '../types/esports';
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
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Gérer mes favoris"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#121212] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#1A1A1A] px-5 py-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-wider text-[#F6F8F4]">
              MES <span className="text-[#FF005C]">FAVORIS</span>
            </h2>
            <p className="text-xs text-[#9E9E9E]">
              Sélectionne tes jeux et équipes pour filtrer le flux
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="rounded-md border border-white/15 bg-[#232323] p-2 text-[#9E9E9E] transition hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Active Filter Toggle */}
          <div className="flex items-center justify-between rounded-md border border-white/10 bg-[#1A1A1A] p-3.5">
            <div>
              <p className="text-sm font-semibold text-[#F6F8F4]">
                Afficher uniquement mes favoris
              </p>
              <p className="text-xs text-[#9E9E9E]">
                Masque tous les autres matchs du calendrier
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleOnlyFavorites}
              className={`relative h-6 w-11 rounded-full transition cursor-pointer ${
                onlyFavorites ? 'bg-[#FF005C]' : 'bg-[#2D2D2D]'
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
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#F6F8F4]">
                Jeux Favoris ({favoriteGames.length})
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {GAMES.map((game) => {
                const isFav = favoriteGames.includes(game.slug);
                return (
                  <button
                    key={game.slug}
                    type="button"
                    onClick={() => onToggleGameFavorite(game.slug)}
                    className="flex items-center justify-between gap-2 rounded-sm border px-3 py-2.5 text-left transition cursor-pointer"
                    style={{
                      backgroundColor: isFav ? `${game.accent}22` : '#1A1A1A',
                      borderColor: isFav
                        ? game.accent
                        : 'rgba(255,255,255,0.1)',
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0"
                        style={{ backgroundColor: game.accent }}
                      />
                      <span className="truncate text-xs font-semibold text-[#F6F8F4]">
                        {game.name}
                      </span>
                    </div>
                    <Star
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isFav
                          ? 'fill-[#FFC400] text-[#FFC400]'
                          : 'text-[#6A6A6A]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Favorite Teams Section */}
          <div>
            <h3 className="mb-2.5 font-display text-lg font-bold uppercase tracking-wider text-[#F6F8F4]">
              Équipes Favorites ({favoriteTeams.length})
            </h3>

            <div className="relative mb-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E9E9E]" />
              <input
                type="text"
                value={teamQuery}
                onChange={(e) => setTeamQuery(e.target.value)}
                placeholder="Filtrer une équipe (ex: Gentle Mates, KC, T1)..."
                className="w-full rounded-md border border-white/10 bg-[#1A1A1A] py-2 pl-9 pr-3 text-sm text-[#F6F8F4] placeholder-[#6A6A6A] focus:border-[#FF005C] focus:outline-none"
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
                        : 'border-white/[0.07] bg-[#1A1A1A] hover:border-white/20 hover:bg-[#232323]'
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
                        <span className="block truncate text-sm font-semibold text-[#F6F8F4]">
                          {team.name}
                        </span>
                        <span className="block text-[10px] uppercase tracking-wider text-[#9E9E9E]">
                          {team.acronym}
                          {team.location ? ` • ${team.location}` : ''}
                        </span>
                      </div>
                    </div>
                    <Star
                      className={`h-4 w-4 shrink-0 ${
                        isFav
                          ? 'fill-[#FFC400] text-[#FFC400]'
                          : 'text-[#6A6A6A]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#1A1A1A] px-5 py-3.5">
          <button
            type="button"
            onClick={onClearFavorites}
            disabled={favoriteGames.length === 0 && favoriteTeams.length === 0}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9E9E9E] transition hover:text-[#FF0224] disabled:opacity-40 cursor-pointer"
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
