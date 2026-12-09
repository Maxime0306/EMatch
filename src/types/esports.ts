export type GameSlug = 'valorant' | 'lol' | 'cs2' | 'rl' | 'cod' | 'dota2' | 'r6';

export type MatchStatus = 'live' | 'upcoming' | 'past';

export type TournamentTier = 'S' | 'A' | 'B';

export interface MatchTeam {
  id: number;
  name: string;
  acronym: string;
  logo: string | null;
  location: string | null;
  score: number;
}

export interface Match {
  id: number;
  game: GameSlug;
  status: MatchStatus;
  tier: TournamentTier;
  leagueName: string;
  leagueLogo: string | null;
  tournamentName: string;
  stage: string;
  bestOf: number;
  scheduledAt: string;
  streamUrl: string | null;
  winnerId: number | null;
  teams: [MatchTeam, MatchTeam];
}

export interface Player {
  id: number;
  handle: string;
  firstName: string;
  lastName: string;
  role: string;
  nationality: string | null;
  imageUrl: string | null;
}

export interface TeamRoster {
  id: number;
  name: string;
  acronym: string;
  logo: string | null;
  location: string | null;
  players: Player[];
}

export type RostersMap = Record<string, TeamRoster>;

export interface DataMeta {
  updatedAt: string;
  source: 'pandascore' | 'demo';
  counts: {
    total: number;
    live: number;
    upcoming: number;
    past: number;
    teams: number;
  };
}

export interface FavoritesState {
  games: GameSlug[];
  teams: number[];
  onlyFavorites: boolean;
}
