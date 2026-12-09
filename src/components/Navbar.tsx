import { Moon, Search, SlidersHorizontal, Star, Sun, X } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onlyFavorites: boolean;
  totalFavoritesCount: number;
  onToggleOnlyFavorites: () => void;
  onOpenFavoritesDrawer: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  onlyFavorites,
  totalFavoritesCount,
  onToggleOnlyFavorites,
  onOpenFavoritesDrawer,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#121212]/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 dark:text-[#9E9E9E]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher équipe, tournoi, joueur..."
            className="w-full rounded-md border border-black/10 bg-[#F4F4F6] py-1.5 pl-9 pr-8 text-sm text-zinc-900 placeholder-zinc-400 transition focus:border-[#FF005C] focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#1A1A1A] dark:text-[#F6F8F4] dark:placeholder-[#6A6A6A] dark:focus:bg-[#1A1A1A]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Effacer la recherche"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-900 dark:text-[#9E9E9E] dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Right Controls: Theme Toggle + Favorites */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'light' ? 'Passer en mode sombre' : 'Passer en mode clair'}
            aria-label={theme === 'light' ? 'Mode sombre' : 'Mode clair'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-black/15 bg-[#F4F4F6] text-zinc-800 transition hover:border-black/30 hover:bg-zinc-200 dark:border-white/15 dark:bg-[#1A1A1A] dark:text-[#F6F8F4] dark:hover:border-white/30 dark:hover:bg-[#232323] cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-[#FFC400]" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleOnlyFavorites}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
              onlyFavorites
                ? 'border-[#FF005C] bg-[#FF005C] text-white shadow-[0_0_16px_rgba(255,0,92,0.3)]'
                : 'border-black/15 bg-[#F4F4F6] text-zinc-900 hover:border-[#FF005C]/60 hover:bg-zinc-200 dark:border-white/15 dark:bg-[#1A1A1A] dark:text-[#F6F8F4] dark:hover:border-[#FF005C]/60 dark:hover:bg-[#232323]'
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                onlyFavorites ? 'fill-white text-white' : 'text-[#FF005C]'
              }`}
            />
            <span className="hidden sm:inline">Mes Favoris</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-sm px-1 text-[11px] font-bold tabular-nums ${
                onlyFavorites
                  ? 'bg-[#410017] text-white'
                  : 'bg-black/10 text-zinc-900 dark:bg-[#262626] dark:text-[#F6F8F4]'
              }`}
            >
              {totalFavoritesCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenFavoritesDrawer}
            title="Gérer mes favoris"
            className="inline-flex items-center gap-1.5 rounded-md border border-black/15 bg-[#F4F4F6] px-2.5 py-1.5 text-xs font-medium text-zinc-900 transition hover:border-black/30 hover:bg-zinc-200 dark:border-white/15 dark:bg-[#1A1A1A] dark:text-[#F6F8F4] dark:hover:border-white/30 dark:hover:bg-[#232323] cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#EE3694]" />
            <span className="hidden md:inline">Gérer</span>
          </button>
        </div>
      </div>
    </header>
  );
}
