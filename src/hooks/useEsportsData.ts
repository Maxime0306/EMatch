import { useEffect, useState } from 'react';
import type { DataMeta, Match, RostersMap } from '../types/esports';

interface EsportsDataState {
  matches: Match[];
  rosters: RostersMap;
  meta: DataMeta | null;
  loading: boolean;
  error: string | null;
}

export function useEsportsData(): EsportsDataState {
  const [state, setState] = useState<EsportsDataState>({
    matches: [],
    rosters: {},
    meta: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [matchesRes, rostersRes, metaRes] = await Promise.all([
          fetch('./data/matches.json'),
          fetch('./data/rosters.json'),
          fetch('./data/meta.json'),
        ]);

        if (!matchesRes.ok || !rostersRes.ok) {
          throw new Error('Impossible de charger les données esport.');
        }

        const [matches, rosters, meta] = await Promise.all([
          matchesRes.json() as Promise<Match[]>,
          rostersRes.json() as Promise<RostersMap>,
          metaRes.ok ? (metaRes.json() as Promise<DataMeta>) : Promise.resolve(null),
        ]);

        if (!cancelled) {
          setState({
            matches,
            rosters,
            meta,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            loading: false,
            error: err instanceof Error ? err.message : 'Erreur inconnue',
          }));
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
