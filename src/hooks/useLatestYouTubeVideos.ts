import { useEffect, useState } from "react";
import { siteConfig } from "@/config/siteConfig";

export interface YouTubeVideoItem {
  id: string;
  title: string;
  link: string;
  thumbnail: string;
  publishedAt: string;
  formattedDate: string;
  isShort: boolean;
}

interface Rss2JsonItem {
  title?: string;
  pubDate?: string;
  link?: string;
  guid?: string;
  thumbnail?: string;
}

interface Rss2JsonResponse {
  status?: string;
  items?: Rss2JsonItem[];
}

const MAX_VIDEOS = 3;

const FALLBACK_VIDEOS: YouTubeVideoItem[] = [
  {
    id: "QA4exHNeprA",
    title:
      "दूसरों के सहारे छत मिल सकती है, सुकून का आशियाना खुद बनाना पड़ता है।#shorts #ytshorts",
    link: "https://www.youtube.com/shorts/QA4exHNeprA",
    thumbnail: "https://i2.ytimg.com/vi/QA4exHNeprA/hqdefault.jpg",
    publishedAt: "2026-11-20T11:21:02Z",
    formattedDate: "20 Nov 2026",
    isShort: true,
  },
  {
    id: "FYZGaFOWNGU",
    title: "Manifestation works #shorts #grahpravesh",
    link: "https://www.youtube.com/shorts/FYZGaFOWNGU",
    thumbnail: "https://i3.ytimg.com/vi/FYZGaFOWNGU/hqdefault.jpg",
    publishedAt: "2026-11-14T12:26:53Z",
    formattedDate: "14 Nov 2026",
    isShort: true,
  },
  {
    id: "lPY3HsI3ATk",
    title: "How to handle GST Notice??",
    link: "https://www.youtube.com/shorts/lPY3HsI3ATk",
    thumbnail: "https://i1.ytimg.com/vi/lPY3HsI3ATk/hqdefault.jpg",
    publishedAt: "2026-11-12T11:33:31Z",
    formattedDate: "12 Nov 2026",
    isShort: true,
  },
];

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function extractVideoId(item: Rss2JsonItem): string {
  if (item.guid?.startsWith("yt:video:")) {
    return item.guid.replace("yt:video:", "").trim();
  }
  const match = item.link?.match(/(?:v=|\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

function parsePubDate(rawDate?: string): { iso: string; formatted: string } {
  if (!rawDate) {
    return { iso: "", formatted: "" };
  }
  const normalized = rawDate.includes("T") ? rawDate : `${rawDate.replace(" ", "T")}Z`;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) {
    return { iso: "", formatted: "" };
  }
  const formatted = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
  return { iso: parsed.toISOString(), formatted };
}

function mapRssItem(item: Rss2JsonItem): YouTubeVideoItem | null {
  const id = extractVideoId(item);
  const link = item.link?.trim();
  if (!id || !link) return null;

  const { iso, formatted } = parsePubDate(item.pubDate);
  const isShort =
    link.includes("/shorts/") || /#shorts\b/i.test(item.title ?? "");

  return {
    id,
    title: decodeHtmlEntities((item.title ?? "Untitled Video").trim()),
    link,
    thumbnail:
      item.thumbnail?.trim() || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    publishedAt: iso,
    formattedDate: formatted,
    isShort,
  };
}

export function useLatestYouTubeVideos(
  channelId: string = siteConfig.theCaCouple.youtubeChannelId,
  limit: number = MAX_VIDEOS
) {
  const [videos, setVideos] = useState<YouTubeVideoItem[]>(FALLBACK_VIDEOS.slice(0, limit));
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (!channelId) {
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(
      channelId
    )}`;
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
      rssUrl
    )}`;

    async function fetchVideos() {
      try {
        const response = await fetch(apiUrl, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`RSS proxy returned ${response.status}`);
        }
        const data: Rss2JsonResponse = await response.json();
        if (data.status !== "ok" || !Array.isArray(data.items)) {
          throw new Error("Invalid RSS proxy response");
        }

        const mapped = data.items
          .map(mapRssItem)
          .filter((item): item is YouTubeVideoItem => item !== null)
          .slice(0, limit);

        if (mapped.length > 0) {
          setVideos(mapped);
          setIsLive(true);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setIsLive(false);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchVideos();
    return () => controller.abort();
  }, [channelId, limit]);

  return { videos, isLoading, isLive };
}
