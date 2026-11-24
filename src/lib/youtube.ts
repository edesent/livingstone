import { church } from "@/lib/site";

export type LiveStatus = {
  isLive: boolean;
  videoId: string | null;
};

export type SermonVideo = {
  id: string;
  title: string;
  description: string;
  published: string;
  thumbnail: string;
};

function matchTag(block: string, tag: string) {
  const expression = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`);
  return block.match(expression)?.[1]?.trim() ?? "";
}

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function stripHtml(value: string) {
  return decodeXml(value).replace(/<[^>]+>/g, "").trim();
}

export async function getLiveStatus(): Promise<LiveStatus> {
  try {
    const response = await fetch(
      `https://www.youtube.com/channel/${church.youtubeChannelId}/live`,
      {
        next: { revalidate: 10 },
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
          "Accept-Language": "en-US,en;q=0.9",
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
      },
    );

    if (!response.ok) return { isLive: false, videoId: null };

    const html = await response.text();
    if (!html.includes('"hlsManifestUrl"')) {
      return { isLive: false, videoId: null };
    }

    const canonical = html.match(
      /<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]+)"/,
    );
    const videoId = canonical?.[1] ?? null;

    return { isLive: Boolean(videoId), videoId };
  } catch {
    return { isLive: false, videoId: null };
  }
}

export async function getSermons(limit = 12): Promise<SermonVideo[]> {
  try {
    const response = await fetch(church.youtubeFeed, {
      next: { revalidate: 1800 },
    });

    if (!response.ok) return [];

    const xml = await response.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];

    return entries.slice(0, limit).flatMap((entry) => {
      const id = matchTag(entry, "yt:videoId");
      const isoDate = matchTag(entry, "published");
      if (!id || !isoDate) return [];

      const thumbnail =
        entry.match(/<media:thumbnail[^>]*url="([^"]+)"/)?.[1] ??
        `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

      return [
        {
          id,
          title: stripHtml(matchTag(entry, "title")),
          description: stripHtml(matchTag(entry, "media:description")),
          published: new Date(isoDate).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
            timeZone: "America/Chicago",
          }),
          thumbnail: decodeXml(thumbnail),
        },
      ];
    });
  } catch {
    return [];
  }
}
