import { ExternalLink, Star, Trophy, Users } from 'lucide-react';
import { GAMES_BY_SLUG } from '../config/games';
import type { Match } from '../types/esports';
import { formatMatchTime } from '../utils/formatters';
import { TeamLogo } from './TeamLogo';

interface MatchCardProps {
  match: Match;
  isTeamFavorite: (teamId: number) => boolean;
  onToggleTeamFavorite: (teamId: number) => void;
  onOpenRoster: (match: Match) => void;
}

export function MatchCard({
  match,
  isTeamFavorite,
  onToggleTeamFavorite,
  onOpenRoster,
}: MatchCardProps) {
  const game = GAMES_BY_SLUG[match.game];
  const [teamA, teamB] = match.teams;
  const isLive = match.status === 'live';
  const isPast = match.status === 'past';
  const winnerA = isPast && (match.winnerId === teamA.id || teamA.score > teamB.score);
  const winnerB = isPast && (match.winnerId === teamB.id || teamB.score > teamA.score);

  const favA = isTeamFavorite(teamA.id);
  const favB = isTeamFavorite(teamB.id);

  return (
    <article
      className="group relative flex flex-col justify-between overflow-hidden rounded-md border border-white/10 bg-[#1A1A1A] transition-all duration-200 hover:border-white/25 hover:bg-[#1E1E1E]"
      style={{
        borderLeftWidth: '3px',
        borderLeftColor: game.accent,
      }}
    >
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[#161616] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="shrink-0 px-1.5 py-0.5 font-display text-[11px] font-extrabold uppercase tracking-wider"
            style={{
              backgroundColor: game.badgeBg,
              color: game.accent,
            }}
          >
            {game.shortName}
          </span>

          <span className="truncate text-xs font-medium text-[#EDEDED]">
            {match.tournamentName}
          </span>

          {match.tier === 'S' && (
            <span className="hidden sm:inline-flex shrink-0 items-center gap-1 border border-[#FFC400]/40 bg-[#FFC400]/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFC400]">
              <Trophy className="h-2.5 w-2.5" />
              S-Tier
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-sm bg-[#262626] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#9E9E9E]">
            BO{match.bestOf}
          </span>

          {isLive ? (
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#1FDC62]/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1FDC62]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1FDC62] animate-live-dot" />
              LIVE
            </span>
          ) : isPast ? (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9E9E9E]">
              Terminé
            </span>
          ) : (
            <span className="font-display text-sm font-bold tabular-nums tracking-wider text-[#F6F8F4]">
              {formatMatchTime(match.scheduledAt)}
            </span>
          )}
        </div>
      </div>

      {/* Stage Subtitle */}
      <div className="px-4 pt-2.5 text-[11px] uppercase tracking-wider text-[#9E9E9E]">
        {match.leagueName} • {match.stage}
      </div>

      {/* Teams & Scoreboard */}
      <div className="flex flex-col gap-2.5 px-4 py-3.5">
        {[
          { team: teamA, isWinner: winnerA, isFav: favA },
          { team: teamB, isWinner: winnerB, isFav: favB },
        ].map(({ team, isWinner, isFav }) => (
          <div
            key={team.id}
            className={`flex items-center justify-between gap-3 rounded-sm px-2.5 py-2 transition ${
              isWinner
                ? 'bg-[#1FDC62]/[0.07] border border-[#1FDC62]/20'
                : 'bg-[#232323]/60 border border-transparent'
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleTeamFavorite(team.id)}
                title={
                  isFav
                    ? `Retirer ${team.name} des favoris`
                    : `Ajouter ${team.name} aux favoris`
                }
                aria-label={`Favori ${team.name}`}
                className="shrink-0 p-1 text-[#6A6A6A] transition hover:text-[#FFC400] cursor-pointer"
              >
                <Star
                  className={`h-4 w-4 transition-transform active:scale-90 ${
                    isFav ? 'fill-[#FFC400] text-[#FFC400]' : ''
                  }`}
                />
              </button>

              <TeamLogo
                name={team.name}
                acronym={team.acronym}
                logo={team.logo}
                size="sm"
              />

              <button
                type="button"
                onClick={() => onOpenRoster(match)}
                className="min-w-0 text-left hover:underline cursor-pointer"
              >
                <span
                  className={`block truncate text-sm font-semibold ${
                    isPast && !isWinner ? 'text-[#9E9E9E]' : 'text-[#F6F8F4]'
                  }`}
                >
                  {team.name}
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-wider text-[#6A6A6A]">
                  {team.acronym}
                  {team.location ? ` • ${team.location}` : ''}
                </span>
              </button>
            </div>

            {/* Score */}
            <div className="shrink-0">
              {match.status === 'upcoming' ? (
                <span className="font-display text-lg font-bold tabular-nums text-[#6A6A6A]">
                  —
                </span>
              ) : (
                <span
                  className={`inline-flex h-8 min-w-8 items-center justify-center rounded-sm px-2 font-display text-2xl font-extrabold tabular-nums ${
                    isWinner
                      ? 'bg-[#1FDC62]/20 text-[#1FDC62]'
                      : isLive
                        ? 'bg-[#2D2D2D] text-[#F6F8F4]'
                        : 'bg-[#232323] text-[#6A6A6A]'
                  }`}
                >
                  {team.score}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] bg-[#161616] px-4 py-2.5">
        <button
          type="button"
          onClick={() => onOpenRoster(match)}
          className="inline-flex items-center gap-1.5 rounded-sm border border-white/10 bg-[#232323] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#F6F8F4] transition hover:border-[#FF005C] hover:bg-[#FF005C] hover:text-white cursor-pointer"
        >
          <Users className="h-3.5 w-3.5" />
          <span>Voir les Rosters</span>
        </button>

        {match.streamUrl && (isLive || match.status === 'upcoming') && (
          <a
            href={match.streamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#EE3694] transition hover:text-[#FF005C]"
          >
            <span>{isLive ? 'Regarder' : 'Stream'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
