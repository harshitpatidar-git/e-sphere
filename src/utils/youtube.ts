const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtu.be',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
]);

const VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

export interface ParsedYouTubeVideo {
  videoId: string;
  watchUrl: string;
  embedUrl: string;
}

export function parseAndValidateYouTubeUrl(rawUrl: string): ParsedYouTubeVideo | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 500) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_YOUTUBE_HOSTS.has(host)) {
    return null;
  }

  let videoId = '';

  if (host === 'youtu.be' || host === 'www.youtu.be') {
    videoId = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
  } else if (parsed.pathname === '/watch') {
    videoId = parsed.searchParams.get('v') ?? '';
  } else if (parsed.pathname.startsWith('/embed/')) {
    videoId = parsed.pathname.split('/')[2] ?? '';
  } else if (parsed.pathname.startsWith('/shorts/')) {
    videoId = parsed.pathname.split('/')[2] ?? '';
  } else if (parsed.pathname.startsWith('/live/')) {
    videoId = parsed.pathname.split('/')[2] ?? '';
  }

  if (!VIDEO_ID_REGEX.test(videoId)) {
    return null;
  }

  return {
    videoId,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`,
  };
}

export interface EmbedUrlOptions {
  privacyEnhanced?: boolean;
  origin?: string;
}

export function buildSafeEmbedUrl(
  videoId: string,
  options: EmbedUrlOptions = {}
): string | null {
  if (!VIDEO_ID_REGEX.test(videoId)) return null;
  const host = options.privacyEnhanced
    ? 'https://www.youtube-nocookie.com'
    : 'https://www.youtube.com';
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    enablejsapi: '1',
  });
  const resolvedOrigin =
    options.origin ??
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : undefined);
  if (resolvedOrigin && /^https?:\/\//i.test(resolvedOrigin)) {
    params.set('origin', resolvedOrigin);
  }
  return `${host}/embed/${videoId}?${params.toString()}`;
}

export function buildSafeWatchUrl(videoId: string): string | null {
  if (!VIDEO_ID_REGEX.test(videoId)) return null;
  return `https://www.youtube.com/watch?v=${videoId}`;
}
