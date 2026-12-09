import { useMemo, useState } from 'react';
import { AlertCircle, SlidersHorizontal, Star } from 'lucide-react';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { GameFilterBar } from './components/GameFilterBar';
import { MatchCard } from './components/MatchCard';
import { Navbar } from './components/Navbar';
import { RosterModal } from './components/RosterModal';
import { StatusTabs, type StatusFilter } from './components/StatusTabs';
import { useEsportsData } from './hooks/useEsportsData';
import { useFavorites } from './hooks/useFavorites';
import { useTheme } from './hooks/useTheme';
import type { GameSlug, Match, MatchTeam } from './types/esports';
import { formatMatchDateLabel } from './utils/formatters';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { matches, rosters, loading, error } = useEsportsData();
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
        title: 'En Direct',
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

  return (
    <div className="min-h-screen bg-white text-zinc-900 transition-colors dark:bg-[#121212] dark:text-[#F6F8F4] flex flex-col">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onlyFavorites={onlyFavorites}
        totalFavoritesCount={totalFavoritesCount}
        onToggleOnlyFavorites={toggleOnlyFavorites}
        onOpenFavoritesDrawer={() => setFavoritesDrawerOpen(true)}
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

        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-52 animate-pulse rounded-md border border-black/10 bg-[#F4F4F6] dark:border-white/10 dark:bg-[#1A1A1A]"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 flex items-center gap-3 rounded-md border border-[#FF0224]/40 bg-[#FF0224]/10 p-4 text-sm text-zinc-900 dark:text-[#F6F8F4]">
            <AlertCircle className="h-5 w-5 shrink-0 text-[#FF0224]" />
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && visibleMatches.length === 0 && (
          <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-dashed border-black/15 bg-[#F7F7F8] px-6 py-12 text-center dark:border-white/15 dark:bg-[#1A1A1A]">
            <Star className="h-9 w-9 text-[#FF005C]" />
            <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-wider text-zinc-900 dark:text-[#F6F8F4]">
              {onlyFavorites && totalFavoritesCount === 0
                ? 'Aucun favori'
                : 'Aucun match'}
            </h3>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              {onlyFavorites && (
                <button
                  type="button"
                  onClick={() => setFavoritesDrawerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FF005C] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EE3694] cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Gérer mes favoris</span>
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
                className="rounded-md border border-black/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-900 transition hover:border-black/30 dark:border-white/15 dark:bg-[#232323] dark:text-[#F6F8F4] dark:hover:border-white/30 cursor-pointer"
              >
                Tout afficher
              </button>
            </div>
          </div>
        )}

        {!loading && !error && groupedSections.length > 0 && (
          <div className="mt-6 space-y-8 pb-8">
            {groupedSections.map((section) => (
              <section key={section.id}>
                <div className="mb-3.5 flex items-center gap-3">
                  {section.isLive && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10B94E] dark:bg-[#1FDC62] animate-live-dot" />
                  )}
                  <h2 className="font-display text-2xl font-extrabold uppercase tracking-wider text-zinc-900 dark:text-[#F6F8F4]">
                    {section.title}
                  </h2>
                  <span className="rounded-sm bg-black/5 px-2 py-0.5 text-xs font-bold tabular-nums text-zinc-600 dark:bg-[#232323] dark:text-[#9E9E9E]">
                    {section.matches.length}
                  </span>
                  <div className="h-px flex-1 bg-black/10 dark:bg-white/10" />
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

      <RosterModal
        match={activeRosterMatch}
        rosters={rosters}
        isTeamFavorite={isTeamFavorite}
        onToggleTeamFavorite={toggleTeamFavorite}
        onClose={() => setActiveRosterMatch(null)}
      />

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
