import { CalendarClock, History, Layers, Radio, Star } from 'lucide-react';
import type { MatchStatus } from '../types/esports';

export type StatusFilter = MatchStatus | 'all';

interface StatusTabsProps {
  selectedStatus: StatusFilter;
  onSelectStatus: (status: StatusFilter) => void;
  counts: {
    all: number;
    live: number;
    upcoming: number;
    past: number;
  };
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
}

export function StatusTabs({
  selectedStatus,
  onSelectStatus,
  counts,
  onlyFavorites,
  onToggleOnlyFavorites,
}: StatusTabsProps) {
  const tabs: {
    id: StatusFilter;
    label: string;
    count: number;
    icon: React.ReactNode;
    liveStyle?: boolean;
  }[] = [
    {
      id: 'all',
      label: 'Tous',
      count: counts.all,
      icon: <Layers className="h-3.5 w-3.5" />,
    },
    {
      id: 'live',
      label: 'En Direct',
      count: counts.live,
      icon: <Radio className="h-3.5 w-3.5" />,
      liveStyle: true,
    },
    {
      id: 'upcoming',
      label: 'À Venir',
      count: counts.upcoming,
      icon: <CalendarClock className="h-3.5 w-3.5" />,
    },
    {
      id: 'past',
      label: 'Résultats Passés',
      count: counts.past,
      icon: <History className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {tabs.map((tab) => {
          const active = selectedStatus === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectStatus(tab.id)}
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                active
                  ? tab.liveStyle
                    ? 'border-[#10B94E] bg-[#10B94E]/15 text-[#0E9F44] dark:border-[#1FDC62] dark:bg-[#1FDC62]/15 dark:text-[#1FDC62]'
                    : 'border-[#FF005C] bg-[#FF005C] text-white dark:bg-[#FF005C]/15 dark:text-white'
                  : 'border-black/10 bg-[#F7F7F8] text-zinc-600 hover:border-black/25 hover:text-zinc-900 dark:border-white/10 dark:bg-[#1A1A1A] dark:text-[#9E9E9E] dark:hover:border-white/25 dark:hover:text-[#F6F8F4]'
              }`}
            >
              <span
                className={
                  tab.liveStyle && tab.count > 0
                    ? 'text-[#10B94E] dark:text-[#1FDC62]'
                    : active
                      ? 'text-white dark:text-[#FF005C]'
                      : ''
                }
              >
                {tab.icon}
              </span>
              <span>{tab.label}</span>
              <span
                className={`rounded-sm px-1.5 py-0.5 text-[11px] tabular-nums ${
                  active
                    ? 'bg-black/15 dark:bg-black/30'
                    : 'bg-black/5 dark:bg-black/30'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Quick Favorites Switch */}
      <button
        type="button"
        onClick={onToggleOnlyFavorites}
        className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
          onlyFavorites
            ? 'border-[#FF005C] bg-[#FF005C]/10 text-[#FF005C] dark:bg-[#410017] dark:text-[#FF005C]'
            : 'border-black/10 bg-[#F7F7F8] text-zinc-600 hover:border-black/25 hover:text-zinc-900 dark:border-white/10 dark:bg-[#1A1A1A] dark:text-[#9E9E9E] dark:hover:border-white/25 dark:hover:text-[#F6F8F4]'
        }`}
      >
        <Star
          className={`h-3.5 w-3.5 ${
            onlyFavorites ? 'fill-[#FF005C] text-[#FF005C]' : ''
          }`}
        />
        <span>Uniquement mes favoris</span>
      </button>
    </div>
  );
}
