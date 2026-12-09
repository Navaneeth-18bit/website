const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatINR(amount: number | undefined | null): string {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—';
  const absFormatted = Math.abs(amount).toLocaleString('en-IN');
  return amount < 0 ? `-₹${absFormatted}` : `₹${absFormatted}`;
}

export function formatCount(count: number | undefined | null): string {
  if (typeof count !== 'number' || Number.isNaN(count)) return '—';
  return count.toLocaleString('en-IN');
}

export function formatMonthYear(month: number, year: number): string {
  const monthName = MONTHS[month - 1] ?? `Month ${month}`;
  return `${monthName} ${year}`;
}

export function formatMonthName(month: number): string {
  return MONTHS[month - 1] ?? `Month ${month}`;
}

export function formatEventDate(dateStr?: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export type ParsedVideo =
  | { kind: 'mp4'; src: string }
  | { kind: 'iframe'; src: string }
  | null;

export function parseVideoUrl(url?: string): ParsedVideo {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed) || trimmed.startsWith('/')) {
    return { kind: 'mp4', src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const videoId = parsed.searchParams.get('v');
      if (videoId) {
        return {
          kind: 'iframe',
          src: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&playsinline=1`,
        };
      }
      const shortsMatch = parsed.pathname.match(/\/shorts\/([^/]+)/);
      if (shortsMatch?.[1]) {
        const id = shortsMatch[1];
        return {
          kind: 'iframe',
          src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1`,
        };
      }
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id) {
        return {
          kind: 'iframe',
          src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1`,
        };
      }
    }

    if (host === 'vimeo.com') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id) {
        return {
          kind: 'iframe',
          src: `https://player.vimeo.com/video/${id}?autoplay=1&muted=1&loop=1&background=1`,
        };
      }
    }
  } catch {
    return null;
  }

  return null;
}
