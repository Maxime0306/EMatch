import { Search, SlidersHorizontal, Star, X } from 'lucide-react';

interface NavbarProps {
  liveCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onlyFavorites: boolean;
  totalFavoritesCount: number;
  onToggleOnlyFavorites: () => void;
  onOpenFavoritesDrawer: () => void;
  onJumpToLive: () => void;
}

export function Navbar({
  liveCount,
  searchQuery,
  onSearchChange,
  onlyFavorites,
  totalFavoritesCount,
  onToggleOnlyFavorites,
  onOpenFavoritesDrawer,
  onJumpToLive,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#121212]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand Emblem — Gentle Mates × Gentle Suits */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <div className="relative flex h-9 w-9 items-center justify-center bg-[#FF005C] text-white font-display font-extrabold text-lg tracking-wider transition-transform duration-200 group-hover:scale-105">
              <span>EM</span>
              <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 bg-[#1FDC62]" />
            </div>
            <div className="leading-none">
              <span className="block font-display text-2xl font-extrabold uppercase tracking-wider text-[#F6F8F4]">
                E<span className="text-[#FF005C]">MATCH</span>
              </span>
              <span className="hidden sm:block text-[10px] font-medium uppercase tracking-[0.2em] text-[#9E9E9E]">
                Tier 1 Esports Hub
              </span>
            </div>
          </a>

          {liveCount > 0 && (
            <button
              type="button"
              onClick={onJumpToLive}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#1FDC62]/30 bg-[#1FDC62]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1FDC62] transition hover:bg-[#1FDC62]/20 cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-[#1FDC62] animate-live-dot" />
              {liveCount} Live
            </button>
          )}
        </div>

        {/* Search Input */}
        <div className="relative flex-1 max-w-md hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E9E9E]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher équipe, tournoi, joueur..."
            className="w-full rounded-md border border-white/10 bg-[#1A1A1A] py-2 pl-9 pr-8 text-sm text-[#F6F8F4] placeholder-[#6A6A6A] transition focus:border-[#FF005C] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Effacer la recherche"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9E9E9E] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Favorites Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleOnlyFavorites}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
              onlyFavorites
                ? 'border-[#FF005C] bg-[#FF005C] text-white shadow-[0_0_20px_rgba(255,0,92,0.35)]'
                : 'border-white/15 bg-[#1A1A1A] text-[#F6F8F4] hover:border-[#FF005C]/60 hover:bg-[#232323]'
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
                  : 'bg-[#262626] text-[#F6F8F4]'
              }`}
            >
              {totalFavoritesCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenFavoritesDrawer}
            title="Gérer mes jeux et équipes favoris"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#1A1A1A] px-2.5 py-2 text-xs font-medium text-[#F6F8F4] transition hover:border-white/30 hover:bg-[#232323] cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#EE3694]" />
            <span className="hidden lg:inline">Gérer</span>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-white/5 px-4 py-2 sm:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E9E9E]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher équipe, tournoi, joueur..."
            className="w-full rounded-md border border-white/10 bg-[#1A1A1A] py-1.5 pl-9 pr-8 text-sm text-[#F6F8F4] placeholder-[#6A6A6A] focus:border-[#FF005C] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Effacer la recherche"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9E9E9E] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
