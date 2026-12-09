import { useMemo, useState } from 'react';
import { AlertCircle, SlidersHorizontal, Star } from 'lucide-react';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { GameFilterBar } from './components/GameFilterBar';
import { HeroBanner } from './components/HeroBanner';
import { MatchCard } from './components/MatchCard';
import { Navbar } from './components/Navbar';
import { RosterModal } from './components/RosterModal';
import { StatusTabs, type StatusFilter } from './components/StatusTabs';
import { useEsportsData } from './hooks/useEsportsData';
import { useFavorites } from './hooks/useFavorites';
import type { GameSlug, Match, MatchTeam } from './types/esports';
import { formatMatchDateLabel } from './utils/formatters';

export function App() {
  const { matches, rosters, meta, loading, error } = useEsportsData();
  const {
    favoriteGames,
    favoriteTeams,
    onlyFavorites,
    totalFavoritesCount,
    toggleGameFavorite,
    toggleTeamFavorite,
    setOnlyFavorites,
    toggleOnlyFavorites,
    clearFavorites,
    isGameFavorite,
    isTeamFavorite,
    isMatchFavorited,
  } = useFavorites();

  const [selectedGame, setSelectedGame] = useState<GameSlug | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRosterMatch, setActiveRosterMatch] = useState<Match | null>(null);
  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);

  // Extract unique teams across all matches for the Favorites Drawer
  const allTeams = useMemo<MatchTeam[]>(() => {
    const map = new Map<number, MatchTeam>();
    for (const match of matches) {
      for (const team of match.teams) {
        if (!map.has(team.id)) {
          map.set(team.id, team);
        }
      }
    }
    return Array.from(map.values());
  }, [matches]);

  // Base filtered matches (by search + onlyFavorites) for accurate game & status counts
  const baseFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return matches.filter((match) => {
      if (onlyFavorites && !isMatchFavorited(match)) {
        return false;
      }
      if (!q) return true;

      const inMatchMeta =
        match.tournamentName.toLowerCase().includes(q) ||
        match.leagueName.toLowerCase().includes(q) ||
        match.stage.toLowerCase().includes(q) ||
        match.teams.some(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.acronym.toLowerCase().includes(q)
        );
      if (inMatchMeta) return true;

      // Also search inside playing rosters!
      return match.teams.some((t) => {
        const roster = rosters[String(t.id)];
        return roster?.players.some((p) =>
          p.handle.toLowerCase().includes(q)
        );
      });
    });
  }, [matches, onlyFavorites, isMatchFavorited, searchQuery, rosters]);

  const matchCountsByGame = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of baseFiltered) {
      counts[m.game] = (counts[m.game] ?? 0) + 1;
    }
    return counts;
  }, [baseFiltered]);

  const gameFiltered = useMemo(() => {
    if (selectedGame === 'all') return baseFiltered;
    return baseFiltered.filter((m) => m.game === selectedGame);
  }, [baseFiltered, selectedGame]);

  const statusCounts = useMemo(
    () => ({
      all: gameFiltered.length,
      live: gameFiltered.filter((m) => m.status === 'live').length,
      upcoming: gameFiltered.filter((m) => m.status === 'upcoming').length,
      past: gameFiltered.filter((m) => m.status === 'past').length,
    }),
    [gameFiltered]
  );

  const visibleMatches = useMemo(() => {
    const list =
      selectedStatus === 'all'
        ? gameFiltered
        : gameFiltered.filter((m) => m.status === selectedStatus);

    // Order: LIVE first, then UPCOMING ascending, then PAST descending
    const priority = { live: 0, upcoming: 1, past: 2 };
    return [...list].sort((a, b) => {
      if (priority[a.status] !== priority[b.status]) {
        return priority[a.status] - priority[b.status];
      }
      const timeA = new Date(a.scheduledAt).getTime();
      const timeB = new Date(b.scheduledAt).getTime();
      if (a.status === 'past') return timeB - timeA;
      return timeA - timeB;
    });
  }, [gameFiltered, selectedStatus]);

  // Group visible matches into sections: LIVE, then grouped by date
  const groupedSections = useMemo(() => {
    const liveMatches = visibleMatches.filter((m) => m.status === 'live');
    const nonLive = visibleMatches.filter((m) => m.status !== 'live');

    const dateGroups = new Map<string, Match[]>();
    for (const match of nonLive) {
      const key = new Date(match.scheduledAt).toDateString();
      const arr = dateGroups.get(key) ?? [];
      arr.push(match);
      dateGroups.set(key, arr);
    }

    const sections: { id: string; title: string; isLive?: boolean; matches: Match[] }[] = [];
    if (liveMatches.length > 0) {
      sections.push({
        id: 'section-live',
        title: 'En Direct Maintenant',
        isLive: true,
        matches: liveMatches,
      });
    }

    for (const [key, list] of dateGroups.entries()) {
      sections.push({
        id: `section-${key}`,
        title: formatMatchDateLabel(list[0].scheduledAt),
        matches: list,
      });
    }

    return sections;
  }, [visibleMatches]);

  const globalCounts = useMemo(
    () => ({
      live: matches.filter((m) => m.status === 'live').length,
      upcoming: matches.filter((m) => m.status === 'upcoming').length,
      past: matches.filter((m) => m.status === 'past').length,
    }),
    [matches]
  );

  return (
    <div className="min-h-screen bg-[#121212] text-[#F6F8F4] flex flex-col">
      <Navbar
        liveCount={globalCounts.live}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onlyFavorites={onlyFavorites}
        totalFavoritesCount={totalFavoritesCount}
        onToggleOnlyFavorites={toggleOnlyFavorites}
        onOpenFavoritesDrawer={() => setFavoritesDrawerOpen(true)}
        onJumpToLive={() => {
          setSelectedStatus('live');
          setSelectedGame('all');
        }}
      />

      <HeroBanner
        liveCount={globalCounts.live}
        upcomingCount={globalCounts.upcoming}
        pastCount={globalCounts.past}
        favoritesCount={totalFavoritesCount}
        meta={meta}
      />

      <GameFilterBar
        selectedGame={selectedGame}
        onSelectGame={setSelectedGame}
        matchCountsByGame={matchCountsByGame}
        isGameFavorite={isGameFavorite}
        onToggleGameFavorite={toggleGameFavorite}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        <StatusTabs
          selectedStatus={selectedStatus}
          onSelectStatus={setSelectedStatus}
          counts={statusCounts}
          onlyFavorites={onlyFavorites}
          onToggleOnlyFavorites={toggleOnlyFavorites}
        />

        {/* Loading State */}
        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-52 animate-pulse rounded-md border border-white/10 bg-[#1A1A1A]"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-8 flex items-center gap-3 rounded-md border border-[#FF0224]/40 bg-[#FF0224]/10 p-4 text-sm text-[#F6F8F4]">
            <AlertCircle className="h-5 w-5 shrink-0 text-[#FF0224]" />
            <span>{error}</span>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && visibleMatches.length === 0 && (
          <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-dashed border-white/15 bg-[#1A1A1A] px-6 py-14 text-center">
            <Star className="h-10 w-10 text-[#FF005C]" />
            <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-wider text-[#F6F8F4]">
              {onlyFavorites && totalFavoritesCount === 0
                ? 'Aucun favori configuré'
                : 'Aucun match ne correspond à tes filtres'}
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-[#9E9E9E]">
              {onlyFavorites && totalFavoritesCount === 0
                ? 'Ajoute un ou plusieurs jeux ou équipes en favori (icône étoile ★) pour ne voir apparaître que leurs matchs.'
                : 'Essaie de changer de jeu, de statut ou de réinitialiser ta recherche.'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {onlyFavorites && (
                <button
                  type="button"
                  onClick={() => setFavoritesDrawerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FF005C] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EE3694] cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Choisir mes favoris</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSelectedGame('all');
                  setSelectedStatus('all');
                  setSearchQuery('');
                  setOnlyFavorites(false);
                }}
                className="rounded-md border border-white/15 bg-[#232323] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F6F8F4] transition hover:border-white/30 cursor-pointer"
              >
                Afficher tous les matchs
              </button>
            </div>
          </div>
        )}

        {/* Grouped Match Sections */}
        {!loading && !error && groupedSections.length > 0 && (
          <div className="mt-6 space-y-8">
            {groupedSections.map((section) => (
              <section key={section.id}>
                <div className="mb-3.5 flex items-center gap-3">
                  {section.isLive && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1FDC62] animate-live-dot" />
                  )}
                  <h2 className="font-display text-2xl font-extrabold uppercase tracking-wider text-[#F6F8F4]">
                    {section.title}
                  </h2>
                  <span className="rounded-sm bg-[#232323] px-2 py-0.5 text-xs font-bold tabular-nums text-[#9E9E9E]">
                    {section.matches.length}
                  </span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {section.matches.map((match) => (
                    <MatchCard
                      key={match.id}
                      match={match}
                      isTeamFavorite={isTeamFavorite}
                      onToggleTeamFavorite={toggleTeamFavorite}
                      onOpenRoster={setActiveRosterMatch}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-white/10 bg-[#1A1A1A]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[#9E9E9E] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-display text-base font-extrabold uppercase tracking-wider text-[#F6F8F4]">
              E<span className="text-[#FF005C]">MATCH</span>
            </span>
            <span>•</span>
            <span>Design inspiré Gentle Mates × The Gentle Suits</span>
          </div>
          <div>
            Propulsé par GitHub Pages &amp; PandaScore API • Favoris enregistrés
            localement
          </div>
        </div>
      </footer>

      {/* Roster Detail Modal */}
      <RosterModal
        match={activeRosterMatch}
        rosters={rosters}
        isTeamFavorite={isTeamFavorite}
        onToggleTeamFavorite={toggleTeamFavorite}
        onClose={() => setActiveRosterMatch(null)}
      />

      {/* Favorites Manager Drawer */}
      <FavoritesDrawer
        open={favoritesDrawerOpen}
        onClose={() => setFavoritesDrawerOpen(false)}
        allTeams={allTeams}
        favoriteGames={favoriteGames}
        favoriteTeams={favoriteTeams}
        onToggleGameFavorite={toggleGameFavorite}
        onToggleTeamFavorite={toggleTeamFavorite}
        onClearFavorites={clearFavorites}
        onlyFavorites={onlyFavorites}
        onToggleOnlyFavorites={toggleOnlyFavorites}
      />
    </div>
  );
}

export default App;
