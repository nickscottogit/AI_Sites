import { type IStorage } from "./storage";

const RSS_FEED_URL = "https://www.choosecambridge.com/RSSFeed.aspx?CommunityJobs=False&ModID=66&CID=All-0";
const POLL_INTERVAL_MS = 30 * 60 * 1000;
let isSyncing = false;

interface RssItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  guid: string;
}

function stripHtml(html: string): string {
  let text = html;
  text = text.replace(/&lt;/g, "<");
  text = text.replace(/&gt;/g, ">");
  text = text.replace(/&quot;/g, '"');
  text = text.replace(/&amp;/g, "&");
  text = text.replace(/&#8217;/g, "'");
  text = text.replace(/&#8220;/g, '"');
  text = text.replace(/&#8221;/g, '"');
  text = text.replace(/&nbsp;/g, " ");
  text = text.replace(/<[^>]*>/g, "");
  text = text.replace(/\s+/g, " ");
  return text.trim();
}

function getTagContent(xml: string, tag: string): string {
  const closeTag = "</" + tag + ">";
  const openExact = "<" + tag + ">";
  let start = xml.indexOf(openExact);
  let contentStart: number;

  if (start !== -1) {
    contentStart = start + openExact.length;
  } else {
    const openWithAttr = "<" + tag + " ";
    start = xml.indexOf(openWithAttr);
    if (start === -1) return "";
    const closeBracket = xml.indexOf(">", start);
    if (closeBracket === -1) return "";
    contentStart = closeBracket + 1;
  }

  const end = xml.indexOf(closeTag, contentStart);
  if (end === -1) return "";
  return xml.substring(contentStart, end).trim();
}

function parseRssItems(xml: string): RssItem[] {
  const items: RssItem[] = [];
  let searchFrom = 0;

  while (true) {
    const start = xml.indexOf("<item>", searchFrom);
    if (start === -1) break;
    const contentStart = start + 6;
    const end = xml.indexOf("</item>", contentStart);
    if (end === -1) break;

    const itemXml = xml.substring(contentStart, end);
    searchFrom = end + 7;

    const title = getTagContent(itemXml, "title");
    const link = getTagContent(itemXml, "link")
      .replace(/&amp;amp;/g, "&")
      .replace(/&amp;/g, "&");
    const pubDate = getTagContent(itemXml, "pubDate");
    const guid = getTagContent(itemXml, "guid")
      .replace(/&amp;amp;/g, "&")
      .replace(/&amp;/g, "&");
    const description = getTagContent(itemXml, "description");

    if (title && guid) {
      items.push({ title, link, pubDate, description, guid });
    }
  }

  return items;
}

function safeParsePubDate(dateStr: string): Date {
  if (!dateStr) return new Date();
  const parsed = new Date(dateStr);
  return isNaN(parsed.getTime()) ? new Date() : parsed;
}

async function fetchRssFeed(): Promise<RssItem[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(RSS_FEED_URL, { redirect: "follow", signal: controller.signal });
    if (!response.ok) {
      throw new Error(`RSS fetch failed: ${response.status}`);
    }
    const xml = await response.text();
    return parseRssItems(xml);
  } finally {
    clearTimeout(timeout);
  }
}

async function syncRssJobs(storage: IStorage): Promise<number> {
  if (isSyncing) {
    console.log("[RSS] Sync already in progress, skipping");
    return 0;
  }
  isSyncing = true;
  let newCount = 0;
  try {
    const items = await fetchRssFeed();
    console.log(`[RSS] Fetched ${items.length} job(s) from Cambridge feed`);

    for (const item of items) {
      try {
        const existing = await storage.getJobByRssGuid(item.guid);
        if (existing) continue;

        const plainDescription = stripHtml(item.description);
        const pubDate = safeParsePubDate(item.pubDate);

        await storage.createRssJob({
          title: item.title,
          company: "City of Cambridge",
          type: "Full-Time",
          description: plainDescription || `City of Cambridge job posting: ${item.title}`,
          location: "Cambridge, MD",
          contactName: "City of Cambridge",
          rssGuid: item.guid,
          sourceUrl: item.link,
          createdAt: pubDate,
        });

        newCount++;
        console.log(`[RSS] Added new job: ${item.title}`);
      } catch (itemError) {
        console.error(`[RSS] Error processing item "${item.title}":`, itemError);
      }
    }

    if (newCount === 0) {
      console.log("[RSS] No new jobs found");
    }
  } catch (error) {
    console.error("[RSS] Error syncing jobs:", error);
  } finally {
    isSyncing = false;
  }
  return newCount;
}

export function startRssFetcher(storage: IStorage) {
  setTimeout(() => syncRssJobs(storage), 5000);
  setInterval(() => syncRssJobs(storage), POLL_INTERVAL_MS);
  console.log("[RSS] Job feed polling started (every 30 minutes)");
}
