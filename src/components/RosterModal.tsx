import { useEffect, useState } from 'react';
import { ExternalLink, Shield, Star, Users, X } from 'lucide-react';
import { GAMES_BY_SLUG } from '../config/games';
import type { Match, MatchTeam, RostersMap } from '../types/esports';
import {
  countryCodeToFlag,
  formatShortDate,
  getTeamAccentColor,
} from '../utils/formatters';
import { GameLogo } from './GameLogo';
import { TeamLogo } from './TeamLogo';

interface RosterModalProps {
  match: Match | null;
  rosters: RostersMap;
  isTeamFavorite: (teamId: number) => boolean;
  onToggleTeamFavorite: (teamId: number) => void;
  onClose: () => void;
}

export function RosterModal({
  match,
  rosters,
  isTeamFavorite,
  onToggleTeamFavorite,
  onClose,
}: RosterModalProps) {
  const [activeTeamIdx, setActiveTeamIdx] = useState<0 | 1>(0);

  useEffect(() => {
    setActiveTeamIdx(0);
  }, [match?.id]);

  useEffect(() => {
    if (!match) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [match, onClose]);

  if (!match) return null;

  const game = GAMES_BY_SLUG[match.game];
  const [teamA, teamB] = match.teams;

  const renderTeamRoster = (team: MatchTeam) => {
    const roster = rosters[String(team.id)];
    const players = roster?.players ?? [];
    const accent = getTeamAccentColor(team.name);
    const isFav = isTeamFavorite(team.id);

    return (
      <div className="flex flex-col gap-4">
        {/* Team Header */}
        <div className="flex items-center justify-between gap-3 border border-black/10 bg-[#F4F4F6] p-4 dark:border-white/10 dark:bg-[#232323]">
          <div className="flex items-center gap-3">
            <TeamLogo
              name={team.name}
              acronym={team.acronym}
              logo={team.logo}
              size="lg"
            />
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-wider text-zinc-900 dark:text-[#F6F8F4]">
                {team.name}
              </h3>
              <p className="text-xs uppercase tracking-wider text-zinc-500 dark:text-[#9E9E9E]">
                {team.acronym}
                {team.location
                  ? ` • ${countryCodeToFlag(team.location)} ${team.location}`
                  : ''}
                {' • '}
                {players.length} joueurs
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleTeamFavorite(team.id)}
            className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
              isFav
                ? 'border-amber-500/60 bg-amber-500/15 text-amber-600 dark:border-[#FFC400]/60 dark:bg-[#FFC400]/15 dark:text-[#FFC400]'
                : 'border-black/15 bg-white text-zinc-900 hover:border-amber-500/50 dark:border-white/15 dark:bg-[#1A1A1A] dark:text-[#F6F8F4] dark:hover:border-[#FFC400]/50'
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                isFav
                  ? 'fill-amber-400 text-amber-500 dark:fill-[#FFC400] dark:text-[#FFC400]'
                  : ''
              }`}
            />
            <span>{isFav ? 'Favori' : 'Suivre'}</span>
          </button>
        </div>

        {/* Players Grid */}
        {players.length > 0 ? (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {players.map((player) => {
              const fullName = [player.firstName, player.lastName]
                .filter(Boolean)
                .join(' ');
              return (
                <div
                  key={player.id}
                  className="group relative flex items-center gap-3.5 overflow-hidden border border-black/10 bg-[#F7F7F8] p-3 transition hover:border-black/25 hover:bg-zinc-100 dark:border-white/10 dark:bg-[#1A1A1A] dark:hover:border-white/25 dark:hover:bg-[#232323]"
                >
                  <div
                    className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border border-black/10 bg-white dark:border-white/10 dark:bg-[#2D2D2D]"
                    style={{
                      borderBottomColor: accent,
                      borderBottomWidth: '2px',
                    }}
                  >
                    {player.imageUrl ? (
                      <img
                        src={player.imageUrl}
                        alt={player.handle}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : (
                      <span className="font-display text-xl font-extrabold uppercase tracking-wider text-zinc-800 dark:text-[#F6F8F4]/80">
                        {player.handle.slice(0, 2)}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-display text-xl font-extrabold uppercase tracking-wide text-zinc-900 dark:text-[#F6F8F4]">
                        {player.handle}
                      </span>
                      {player.nationality && (
                        <span className="text-sm" title={player.nationality}>
                          {countryCodeToFlag(player.nationality)}
                        </span>
                      )}
                    </div>
                    {fullName && (
                      <p className="truncate text-xs text-zinc-500 dark:text-[#9E9E9E]">
                        {fullName}
                      </p>
                    )}
                    <div className="mt-1.5 inline-flex items-center gap-1 rounded-sm bg-black/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:bg-[#2D2D2D] dark:text-[#EDEDED]">
                      <Shield className="h-2.5 w-2.5" style={{ color: accent }} />
                      <span>{player.role}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center border border-dashed border-black/15 bg-[#F7F7F8] p-8 text-center dark:border-white/15 dark:bg-[#1A1A1A]">
            <Users className="h-8 w-8 text-zinc-400 dark:text-[#6A6A6A]" />
            <p className="mt-2 text-sm text-zinc-500 dark:text-[#9E9E9E]">
              Roster indisponible.
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Rosters ${teamA.name} vs ${teamB.name}`}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-black/15 bg-white shadow-2xl dark:border-white/15 dark:bg-[#121212]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="flex items-center justify-between gap-4 border-b border-black/10 bg-[#F7F7F8] px-5 py-4 dark:border-white/10 dark:bg-[#1A1A1A]"
          style={{
            borderTopWidth: '3px',
            borderTopColor: game.accent,
          }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 font-display text-xs font-extrabold uppercase tracking-wider"
                style={{
                  backgroundColor: game.accent,
                  color: game.accentText,
                }}
              >
                <GameLogo game={match.game} className="h-3.5 w-3.5 shrink-0" />
                <span>{game.name}</span>
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-[#9E9E9E]">
                {match.tournamentName} • BO{match.bestOf}
              </span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-wider text-zinc-900 dark:text-[#F6F8F4] sm:text-3xl">
              {teamA.name}{' '}
              <span className="text-[#FF005C]">
                {match.status === 'upcoming'
                  ? 'VS'
                  : `${teamA.score} - ${teamB.score}`}
              </span>{' '}
              {teamB.name}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-[#9E9E9E]">
              {match.stage} • {formatShortDate(match.scheduledAt)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {match.streamUrl && (
              <a
                href={match.streamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#FF005C] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EE3694]"
              >
                <span>Stream</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="rounded-md border border-black/15 bg-white p-2 text-zinc-500 transition hover:border-black/30 hover:text-zinc-900 dark:border-white/15 dark:bg-[#232323] dark:text-[#9E9E9E] dark:hover:border-white/30 dark:hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Team Switcher */}
        <div className="grid grid-cols-2 border-b border-black/10 bg-[#F7F7F8] dark:border-white/10 dark:bg-[#1A1A1A] lg:hidden">
          {[teamA, teamB].map((team, idx) => {
            const active = activeTeamIdx === idx;
            return (
              <button
                key={team.id}
                type="button"
                onClick={() => setActiveTeamIdx(idx as 0 | 1)}
                className={`py-3 font-display text-base font-bold uppercase tracking-wider transition cursor-pointer ${
                  active
                    ? 'border-b-2 border-[#FF005C] bg-white text-zinc-900 dark:bg-[#232323] dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-[#9E9E9E] dark:hover:text-white'
                }`}
              >
                {team.name}
              </button>
            );
          })}
        </div>

        {/* Rosters Content */}
        <div className="overflow-y-auto p-5">
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-6">
            {renderTeamRoster(teamA)}
            {renderTeamRoster(teamB)}
          </div>

          <div className="lg:hidden">
            {activeTeamIdx === 0
              ? renderTeamRoster(teamA)
              : renderTeamRoster(teamB)}
          </div>
        </div>
      </div>
    </div>
  );
}
