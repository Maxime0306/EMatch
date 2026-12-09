import type { GameSlug } from '../types/esports';

export interface GameConfig {
  slug: GameSlug;
  name: string;
  shortName: string;
  accent: string;
  accentText: string;
  badgeBg: string;
}

export const GAMES: GameConfig[] = [
  {
    slug: 'valorant',
    name: 'Valorant',
    shortName: 'VAL',
    accent: '#EE3694',
    accentText: '#FFFFFF',
    badgeBg: 'rgba(238, 54, 148, 0.14)',
  },
  {
    slug: 'lol',
    name: 'League of Legends',
    shortName: 'LOL',
    accent: '#FFC400',
    accentText: '#121212',
    badgeBg: 'rgba(255, 196, 0, 0.14)',
  },
  {
    slug: 'cs2',
    name: 'Counter-Strike 2',
    shortName: 'CS2',
    accent: '#F7A221',
    accentText: '#121212',
    badgeBg: 'rgba(247, 162, 33, 0.14)',
  },
  {
    slug: 'rl',
    name: 'Rocket League',
    shortName: 'RL',
    accent: '#38BDF8',
    accentText: '#121212',
    badgeBg: 'rgba(56, 189, 248, 0.14)',
  },
  {
    slug: 'cod',
    name: 'Call of Duty',
    shortName: 'COD',
    accent: '#EC8FFF',
    accentText: '#121212',
    badgeBg: 'rgba(236, 143, 255, 0.14)',
  },
  {
    slug: 'dota2',
    name: 'Dota 2',
    shortName: 'DOTA 2',
    accent: '#FF4655',
    accentText: '#FFFFFF',
    badgeBg: 'rgba(255, 70, 85, 0.14)',
  },
  {
    slug: 'r6',
    name: 'Rainbow Six Siege',
    shortName: 'R6',
    accent: '#B7FF00',
    accentText: '#121212',
    badgeBg: 'rgba(183, 255, 0, 0.14)',
  },
];

export const GAMES_BY_SLUG: Record<GameSlug, GameConfig> = GAMES.reduce(
  (acc, game) => {
    acc[game.slug] = game;
    return acc;
  },
  {} as Record<GameSlug, GameConfig>
);
