import { CalendarClock, Radio, Star, Trophy, Zap } from 'lucide-react';
import type { DataMeta } from '../types/esports';
import { formatShortDate } from '../utils/formatters';

interface HeroBannerProps {
  liveCount: number;
  upcomingCount: number;
  pastCount: number;
  favoritesCount: number;
  meta: DataMeta | null;
}

export function HeroBanner({
  liveCount,
  upcomingCount,
  pastCount,
  favoritesCount,
  meta,
}: HeroBannerProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#121212]"
    >
      {/* Subtle magenta/pink radial glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #FF005C 0%, #EE3694 35%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          {/* Editorial Headline */}
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-[#410017] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#FF005C]">
              <Zap className="h-3.5 w-3.5" />
              <span>Tier 1 Esports Tracker • Live &amp; Résultats</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#F6F8F4] sm:text-5xl md:text-6xl">
              TOUS LES MATCHS{' '}
              <span className="brush-highlight text-white">TIER 1</span> EN UN
              COUP D&apos;ŒIL
            </h1>

            <p className="mt-3 max-w-xl text-sm text-[#9E9E9E] sm:text-base">
              Valorant, League of Legends, CS2, Rocket League, Call of Duty,
              Dota 2 &amp; R6. Épingle tes jeux et équipes favoris et explore
              les rosters en direct.
            </p>
          </div>

          {/* Compact Stat Strip (Gentle Suits inspired) */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:min-w-[440px]">
            <div className="rounded-lg border border-white/10 bg-[#1A1A1A] px-3.5 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#9E9E9E]">
                <Radio className="h-3.5 w-3.5 text-[#1FDC62]" />
                <span>En direct</span>
              </div>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-[#1FDC62]">
                {liveCount}
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#1A1A1A] px-3.5 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#9E9E9E]">
                <CalendarClock className="h-3.5 w-3.5 text-[#EE3694]" />
                <span>À venir</span>
              </div>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-[#F6F8F4]">
                {upcomingCount}
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#1A1A1A] px-3.5 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#9E9E9E]">
                <Trophy className="h-3.5 w-3.5 text-[#FFC400]" />
                <span>Résultats</span>
              </div>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-[#F6F8F4]">
                {pastCount}
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#1A1A1A] px-3.5 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#9E9E9E]">
                <Star className="h-3.5 w-3.5 text-[#FF005C]" />
                <span>Favoris</span>
              </div>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-[#FF005C]">
                {favoritesCount}
              </p>
            </div>
          </div>
        </div>

        {/* Source & Freshness Metadata */}
        {meta && (
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-3 text-[11px] text-[#9E9E9E]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  meta.source === 'pandascore' ? 'bg-[#1FDC62]' : 'bg-[#FFC400]'
                }`}
              />
              Source :{' '}
              <strong className="text-[#F6F8F4]">
                {meta.source === 'pandascore'
                  ? 'PandaScore API (Synchronisé)'
                  : 'Dataset Tier 1 intégré (Ajoutez PANDASCORE_API_KEY dans GitHub Secrets pour la synchro live)'}
              </strong>
            </span>
            <span className="tabular-nums">
              Dernière mise à jour : {formatShortDate(meta.updatedAt)}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
