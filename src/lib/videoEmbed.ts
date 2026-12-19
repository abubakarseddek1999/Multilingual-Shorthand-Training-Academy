export type VideoEmbedInfo =
  | {
      kind: "direct";
      src: string;
      originalUrl: string;
      provider: "Video";
    }
  | {
      kind: "iframe";
      src: string;
      originalUrl: string;
      thumbnailUrl?: string;
      provider: "YouTube" | "Google Drive" | "Vimeo" | "Bunny Stream" | "Facebook";
    }
  | {
      kind: "external";
      src: string;
      originalUrl: string;
      provider: string;
    };

function parseSafeHttpUrl(raw: string): URL | null {
  try {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const url = new URL(trimmed);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }
    return url;
  } catch {
    return null;
  }
}

function extractYouTubeId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "").toLowerCase();

  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id && /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : null;
  }

  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") {
      const id = url.searchParams.get("v");
      return id && /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : null;
    }
    const parts = url.pathname.split("/").filter(Boolean);
    if (
      parts.length >= 2 &&
      (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live")
    ) {
      const id = parts[1];
      return id && /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : null;
    }
  }

  return null;
}

function extractGoogleDriveId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  if (host !== "drive.google.com") return null;

  const fileMatch = url.pathname.match(/\/file\/d\/([A-Za-z0-9_-]+)/);
  if (fileMatch?.[1]) return fileMatch[1];

  const idParam = url.searchParams.get("id");
  if (idParam && /^[A-Za-z0-9_-]+$/.test(idParam)) return idParam;

  return null;
}

function extractVimeoId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  if (host === "vimeo.com") {
    const match = url.pathname.match(/^\/(\d+)/);
    return match?.[1] ?? null;
  }
  if (host === "player.vimeo.com") {
    const match = url.pathname.match(/^\/video\/(\d+)/);
    return match?.[1] ?? null;
  }
  return null;
}

function extractBunnyStreamEmbed(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  if (host === "iframe.mediadelivery.net" || host === "video.bunnycdn.com") {
    const match = url.pathname.match(/^\/(?:embed|play)\/(\d+)\/([A-Za-z0-9-]+)\/?$/);
    if (match?.[1] && match?.[2]) {
      return `https://iframe.mediadelivery.net/embed/${encodeURIComponent(match[1])}/${encodeURIComponent(match[2])}?autoplay=true&loop=false&muted=false&preload=true&responsive=true`;
    }
  }
  return null;
}

function isFacebookVideoUrl(url: URL): boolean {
  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  return (
    host === "facebook.com" ||
    host === "m.facebook.com" ||
    host === "web.facebook.com" ||
    host === "fb.watch"
  );
}

function isDirectVideoPath(pathname: string): boolean {
  return /\.(mp4|webm|ogg|ogv|mov|m4v)$/i.test(pathname);
}

export function resolveClassVideo(
  rawUrl?: string,
  options?: { autoPlay?: boolean }
): VideoEmbedInfo | null {
  if (!rawUrl) return null;
  const url = parseSafeHttpUrl(rawUrl);
  if (!url) return null;

  const shouldAutoPlay = options?.autoPlay ?? true;
  const originalUrl = url.toString();

  if (isDirectVideoPath(url.pathname)) {
    return {
      kind: "direct",
      src: originalUrl,
      originalUrl,
      provider: "Video",
    };
  }

  const ytId = extractYouTubeId(url);
  if (ytId) {
    return {
      kind: "iframe",
      src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&fs=1&color=white${shouldAutoPlay ? "&autoplay=1" : ""}`,
      originalUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(ytId)}`,
      thumbnailUrl: `https://img.youtube.com/vi/${encodeURIComponent(ytId)}/hqdefault.jpg`,
      provider: "YouTube",
    };
  }

  const driveId = extractGoogleDriveId(url);
  if (driveId) {
    return {
      kind: "iframe",
      src: `https://drive.google.com/file/d/${encodeURIComponent(driveId)}/preview`,
      originalUrl,
      provider: "Google Drive",
    };
  }

  const vimeoId = extractVimeoId(url);
  if (vimeoId) {
    return {
      kind: "iframe",
      src: `https://player.vimeo.com/video/${encodeURIComponent(vimeoId)}?autoplay=1`,
      originalUrl,
      provider: "Vimeo",
    };
  }

  const bunnyEmbed = extractBunnyStreamEmbed(url);
  if (bunnyEmbed) {
    return {
      kind: "iframe",
      src: bunnyEmbed,
      originalUrl,
      provider: "Bunny Stream",
    };
  }

  if (isFacebookVideoUrl(url)) {
    const encoded = encodeURIComponent(originalUrl);
    return {
      kind: "iframe",
      src: `https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=false&t=0`,
      originalUrl,
      provider: "Facebook",
    };
  }

  return {
    kind: "external",
    src: originalUrl,
    originalUrl,
    provider: url.hostname.replace(/^www\./, ""),
  };
}
