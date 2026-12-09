import { useCallback, useEffect, useState } from 'react';
import type { FavoritesState, GameSlug, Match } from '../types/esports';

const STORAGE_KEY = 'ematch_favorites_v1';

const DEFAULT_STATE: FavoritesState = {
  games: [],
  teams: [],
  onlyFavorites: false,
};

function readInitialFavorites(): FavoritesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<FavoritesState>;
    return {
      games: Array.isArray(parsed.games) ? parsed.games : [],
      teams: Array.isArray(parsed.teams) ? parsed.teams : [],
      onlyFavorites: Boolean(parsed.onlyFavorites),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useFavorites() {
  const [state, setState] = useState<FavoritesState>(readInitialFavorites);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [state]);

  const toggleGameFavorite = useCallback((slug: GameSlug) => {
    setState((prev) => {
      const exists = prev.games.includes(slug);
      return {
        ...prev,
        games: exists ? prev.games.filter((g) => g !== slug) : [...prev.games, slug],
      };
    });
  }, []);

  const toggleTeamFavorite = useCallback((teamId: number) => {
    setState((prev) => {
      const exists = prev.teams.includes(teamId);
      return {
        ...prev,
        teams: exists ? prev.teams.filter((t) => t !== teamId) : [...prev.teams, teamId],
      };
    });
  }, []);

  const setOnlyFavorites = useCallback((value: boolean) => {
    setState((prev) => ({ ...prev, onlyFavorites: value }));
  }, []);

  const toggleOnlyFavorites = useCallback(() => {
    setState((prev) => ({ ...prev, onlyFavorites: !prev.onlyFavorites }));
  }, []);

  const clearFavorites = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const isGameFavorite = useCallback(
    (slug: GameSlug) => state.games.includes(slug),
    [state.games]
  );

  const isTeamFavorite = useCallback(
    (teamId: number) => state.teams.includes(teamId),
    [state.teams]
  );

  const isMatchFavorited = useCallback(
    (match: Match) => {
      if (state.games.includes(match.game)) return true;
      return match.teams.some((t) => state.teams.includes(t.id));
    },
    [state.games, state.teams]
  );

  const totalFavoritesCount = state.games.length + state.teams.length;

  return {
    favoriteGames: state.games,
    favoriteTeams: state.teams,
    onlyFavorites: state.onlyFavorites,
    totalFavoritesCount,
    toggleGameFavorite,
    toggleTeamFavorite,
    setOnlyFavorites,
    toggleOnlyFavorites,
    clearFavorites,
    isGameFavorite,
    isTeamFavorite,
    isMatchFavorited,
  };
}
