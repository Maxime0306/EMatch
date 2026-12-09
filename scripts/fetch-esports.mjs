#!/usr/bin/env node
/**
 * EMatch — PandaScore API Data Fetcher
 * Fetches Tier 1 matches (live, upcoming, past) and team rosters across 7 major esports.
 * Writes static JSON files to public/data/ for GitHub Pages deployment.
 *
 * Usage:
 *   PANDASCORE_API_KEY=your_token node scripts/fetch-esports.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'public', 'data');

const API_BASE = 'https://api.pandascore.co';
const API_KEY = process.env.PANDASCORE_API_KEY?.trim();

const GAMES = [
  { slug: 'valorant', apiPath: 'valorant' },
  { slug: 'lol', apiPath: 'lol' },
  { slug: 'cs2', apiPath: 'csgo' },
  { slug: 'rl', apiPath: 'rl' },
  { slug: 'cod', apiPath: 'codmw' },
  { slug: 'dota2', apiPath: 'dota2' },
  { slug: 'r6', apiPath: 'r6siege' },
];

const TIER1_SET = new Set(['s', 'a']);

async function apiGet(endpoint) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`PandaScore ${res.status} on ${endpoint}: ${body.slice(0, 160)}`);
  }
  return res.json();
}

function normalizeStatus(status) {
  if (status === 'running') return 'live';
  if (status === 'finished') return 'past';
  return 'upcoming';
}

function normalizeTier(tier) {
  const t = (tier || '').toLowerCase();
  if (t === 's') return 'S';
  if (t === 'a') return 'A';
  if (t === 'b') return 'B';
  return 'A';
}

function pickStreamUrl(streamsList) {
  if (!Array.isArray(streamsList) || streamsList.length === 0) return null;
  const preferred =
    streamsList.find((s) => s.official && (s.language === 'fr' || s.language === 'en') && s.raw_url) ||
    streamsList.find((s) => s.main && s.raw_url) ||
    streamsList.find((s) => s.raw_url);
  return preferred?.raw_url ?? null;
}

function normalizeMatch(raw, gameSlug) {
  const opponents = Array.isArray(raw.opponents) ? raw.opponents : [];
  const teamA = opponents[0]?.opponent;
  const teamB = opponents[1]?.opponent;

  if (!teamA || !teamB) return null;

  const results = Array.isArray(raw.results) ? raw.results : [];
  const scoreA = results.find((r) => r.team_id === teamA.id)?.score ?? 0;
  const scoreB = results.find((r) => r.team_id === teamB.id)?.score ?? 0;

  return {
    id: raw.id,
    game: gameSlug,
    status: normalizeStatus(raw.status),
    tier: normalizeTier(raw.tournament?.tier),
    leagueName: raw.league?.name || 'Tier 1 League',
    leagueLogo: raw.league?.image_url || null,
    tournamentName: raw.serie?.full_name || raw.tournament?.name || raw.league?.name || 'Tournament',
    stage: raw.tournament?.name || 'Main Stage',
    bestOf: raw.number_of_games || 3,
    scheduledAt: raw.begin_at || raw.scheduled_at || raw.original_scheduled_at || new Date().toISOString(),
    streamUrl: pickStreamUrl(raw.streams_list),
    winnerId: raw.winner_id || null,
    teams: [
      {
        id: teamA.id,
        name: teamA.name,
        acronym: teamA.acronym || teamA.name.slice(0, 4).toUpperCase(),
        logo: teamA.image_url || null,
        location: teamA.location || null,
        score: scoreA,
      },
      {
        id: teamB.id,
        name: teamB.name,
        acronym: teamB.acronym || teamB.name.slice(0, 4).toUpperCase(),
        logo: teamB.image_url || null,
        location: teamB.location || null,
        score: scoreB,
      },
    ],
  };
}

function filterTier1WithFallback(rawMatches, limit) {
  const tier1 = rawMatches.filter((m) => TIER1_SET.has((m.tournament?.tier || '').toLowerCase()));
  const pool = tier1.length >= 3 ? tier1 : rawMatches;
  return pool.slice(0, limit);
}

async function fetchGameMatches(game) {
  const [running, upcoming, past] = await Promise.all([
    apiGet(`/${game.apiPath}/matches/running?per_page=15`).catch(() => []),
    apiGet(`/${game.apiPath}/matches/upcoming?per_page=25&sort=begin_at`).catch(() => []),
    apiGet(`/${game.apiPath}/matches/past?per_page=25&sort=-begin_at`).catch(() => []),
  ]);

  const selected = [
    ...filterTier1WithFallback(running, 8),
    ...filterTier1WithFallback(upcoming, 10),
    ...filterTier1WithFallback(past, 10),
  ];

  return selected.map((m) => normalizeMatch(m, game.slug)).filter(Boolean);
}

async function fetchRostersForTeams(teamIds) {
  const rosters = {};
  const chunkSize = 40;

  for (let i = 0; i < teamIds.length; i += chunkSize) {
    const chunk = teamIds.slice(i, i + chunkSize);
    const data = await apiGet(`/teams?filter[id]=${chunk.join(',')}&per_page=100`).catch(() => []);
    for (const team of data) {
      rosters[String(team.id)] = {
        id: team.id,
        name: team.name,
        acronym: team.acronym || team.name.slice(0, 4).toUpperCase(),
        logo: team.image_url || null,
        location: team.location || null,
        players: (team.players || []).map((p) => ({
          id: p.id,
          handle: p.name,
          firstName: p.first_name || '',
          lastName: p.last_name || '',
          role: p.role || 'Player',
          nationality: p.nationality || null,
          imageUrl: p.image_url || null,
        })),
      };
    }
  }

  return rosters;
}

async function main() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  if (!API_KEY) {
    const existingMatches = path.join(DATA_DIR, 'matches.json');
    try {
      await fs.access(existingMatches);
      console.log(
        '[EMatch] PANDASCORE_API_KEY non définie — conservation du dataset statique existant dans public/data/.'
      );
      return;
    } catch {
      console.error('[EMatch] Aucune clé PANDASCORE_API_KEY et aucun dataset statique trouvé.');
      process.exit(1);
    }
  }

  console.log('[EMatch] Récupération des matchs Tier 1 depuis PandaScore...');
  const allMatches = [];

  for (const game of GAMES) {
    try {
      const matches = await fetchGameMatches(game);
      console.log(`  - ${game.slug}: ${matches.length} matchs`);
      allMatches.push(...matches);
    } catch (err) {
      console.warn(`  ! Erreur sur ${game.slug}: ${err.message}`);
    }
  }

  // Deduplicate by match ID
  const uniqueMatchesMap = new Map();
  for (const match of allMatches) {
    uniqueMatchesMap.set(match.id, match);
  }
  const uniqueMatches = Array.from(uniqueMatchesMap.values());

  // Collect all unique team IDs
  const teamIds = Array.from(
    new Set(uniqueMatches.flatMap((m) => m.teams.map((t) => t.id)))
  );

  console.log(`[EMatch] Récupération des rosters pour ${teamIds.length} équipes...`);
  const rosters = await fetchRostersForTeams(teamIds);

  const meta = {
    updatedAt: new Date().toISOString(),
    source: 'pandascore',
    counts: {
      total: uniqueMatches.length,
      live: uniqueMatches.filter((m) => m.status === 'live').length,
      upcoming: uniqueMatches.filter((m) => m.status === 'upcoming').length,
      past: uniqueMatches.filter((m) => m.status === 'past').length,
      teams: Object.keys(rosters).length,
    },
  };

  await Promise.all([
    fs.writeFile(path.join(DATA_DIR, 'matches.json'), JSON.stringify(uniqueMatches, null, 2)),
    fs.writeFile(path.join(DATA_DIR, 'rosters.json'), JSON.stringify(rosters, null, 2)),
    fs.writeFile(path.join(DATA_DIR, 'meta.json'), JSON.stringify(meta, null, 2)),
  ]);

  console.log(
    `[EMatch] Terminé ! ${meta.counts.total} matchs (${meta.counts.live} LIVE, ${meta.counts.upcoming} à venir, ${meta.counts.past} passés) et ${meta.counts.teams} rosters sauvegardés.`
  );
}

main().catch((err) => {
  console.error('[EMatch] Erreur fatale:', err);
  process.exit(1);
});
