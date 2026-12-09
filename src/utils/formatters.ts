export function formatMatchTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '--:--';
  return new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatMatchDateLabel(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Date inconnue';

  const now = new Date();
  const todayStr = now.toDateString();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (date.toDateString() === todayStr) return "Aujourd'hui";
  if (date.toDateString() === tomorrow.toDateString()) return 'Demain';
  if (date.toDateString() === yesterday.toDateString()) return 'Hier';

  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function countryCodeToFlag(code: string | null | undefined): string {
  if (!code || code.length !== 2) return '🌍';
  const upper = code.toUpperCase();
  if (upper === 'EU') return '🇪🇺';
  if (upper === 'UK') return '🇬🇧';
  const codePoints = [...upper].map((c) => 127397 + c.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

export function getTeamAccentColor(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('gentle mates') || lower.includes('m8')) return '#FF005C';
  if (lower.includes('karmine')) return '#00A3FF';
  if (lower.includes('vitality')) return '#FFC400';
  if (lower.includes('fnatic')) return '#FF5900';
  if (lower.includes('g2')) return '#E11D48';
  if (lower.includes('t1')) return '#E2012D';
  if (lower.includes('navi') || lower.includes('natus')) return '#FFEE00';
  if (lower.includes('liquid')) return '#38BDF8';
  if (lower.includes('heretics')) return '#F59E0B';
  if (lower.includes('bds')) return '#EC4899';
  if (lower.includes('falcons')) return '#1FDC62';
  return '#EE3694';
}
