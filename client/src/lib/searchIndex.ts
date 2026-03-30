import { TOPICS, type Topic, type Subcategory, type SubcategoryResource } from "@/data/topics";

export interface SearchResult {
  type: "topic" | "subcategory" | "resource" | "page";
  label: string;
  description: string;
  path: string;
  matchScore: number;
}

interface IndexEntry {
  type: "topic" | "subcategory" | "resource" | "page";
  label: string;
  description: string;
  path: string;
  keywords: string[];
}

const STATIC_PAGES: IndexEntry[] = [
  { type: "page", label: "Events Calendar", description: "Find community events in Cambridge", path: "/calendar", keywords: ["events", "calendar", "community", "activities", "things to do"] },
  { type: "page", label: "Jobs & Volunteering", description: "Local jobs, volunteering, and gig opportunities", path: "/jobs", keywords: ["jobs", "work", "employment", "hiring", "gig", "volunteering", "volunteer", "career"] },
  { type: "page", label: "Deals & Promotions", description: "Local deals and discount alerts", path: "/deals", keywords: ["deals", "discounts", "promotions", "coupons", "sales", "savings"] },
  { type: "page", label: "Track Request", description: "Check the status of your help request", path: "/status", keywords: ["track", "request", "status", "help", "ticket"] },
  { type: "page", label: "Contact", description: "Get in touch with Cambridge Connect", path: "/contact", keywords: ["contact", "help", "support", "email", "phone", "reach"] },
  { type: "page", label: "Get Help", description: "Submit a help request for local services", path: "/intake", keywords: ["help", "assistance", "request", "intake", "apply", "need"] },
  { type: "page", label: "Report a Bug", description: "Report an issue with the website", path: "/bugs", keywords: ["bug", "report", "issue", "problem", "error", "fix"] },
  { type: "page", label: "Submit a Business", description: "Add your business to the Cambridge directory", path: "/submit-business", keywords: ["business", "submit", "add", "directory", "listing", "register"] },
  { type: "page", label: "Community Survey", description: "Share your feedback about Cambridge", path: "/survey", keywords: ["survey", "feedback", "opinion", "community"] },
  { type: "page", label: "Request Content or Feature", description: "Request a resource, service, or feature be added", path: "/request", keywords: ["request", "suggest", "missing", "add", "feature", "content", "want", "need", "wish"] },
];

function buildResourceEntry(
  resource: SubcategoryResource,
  topicId: string,
  subcategoryId: string,
  nestedSubcategoryId?: string
): IndexEntry {
  const path = nestedSubcategoryId
    ? `/services/${topicId}?sub=${subcategoryId}&nested=${nestedSubcategoryId}`
    : `/services/${topicId}?sub=${subcategoryId}`;

  const keywords: string[] = [resource.name.toLowerCase()];
  if (resource.description) keywords.push(resource.description.toLowerCase());
  if (resource.address) keywords.push(resource.address.toLowerCase());

  return {
    type: "resource",
    label: resource.name,
    description: resource.address || resource.description || "",
    path,
    keywords,
  };
}

function buildSubcategoryEntries(
  sub: Subcategory,
  topicId: string,
  parentSubId?: string
): IndexEntry[] {
  const entries: IndexEntry[] = [];

  const subPath = parentSubId
    ? `/services/${topicId}?sub=${parentSubId}&nested=${sub.id}`
    : `/services/${topicId}?sub=${sub.id}`;

  entries.push({
    type: "subcategory",
    label: sub.name,
    description: sub.description,
    path: subPath,
    keywords: [
      sub.name.toLowerCase(),
      sub.description.toLowerCase(),
      ...sub.searchTerms.map(t => t.toLowerCase()),
    ],
  });

  if (sub.resources) {
    for (const resource of sub.resources) {
      entries.push(
        buildResourceEntry(resource, topicId, parentSubId || sub.id, parentSubId ? sub.id : undefined)
      );
    }
  }

  if (sub.subcategories) {
    for (const nested of sub.subcategories) {
      entries.push(...buildSubcategoryEntries(nested, topicId, sub.id));
    }
  }

  return entries;
}

function buildIndex(): IndexEntry[] {
  const entries: IndexEntry[] = [...STATIC_PAGES];

  for (const topic of TOPICS) {
    entries.push({
      type: "topic",
      label: topic.name,
      description: topic.intro,
      path: `/services/${topic.id}`,
      keywords: [
        topic.name.toLowerCase(),
        topic.intro.toLowerCase(),
        ...topic.searchTerms.map(t => t.toLowerCase()),
      ],
    });

    for (const sub of topic.subcategories) {
      entries.push(...buildSubcategoryEntries(sub, topic.id));
    }
  }

  return entries;
}

let cachedIndex: IndexEntry[] | null = null;

function getIndex(): IndexEntry[] {
  if (!cachedIndex) {
    cachedIndex = buildIndex();
  }
  return cachedIndex;
}

function scoreMatch(entry: IndexEntry, queryWords: string[]): number {
  let score = 0;
  const label = entry.label.toLowerCase();

  for (const word of queryWords) {
    if (word.length < 2) continue;

    if (label === word) {
      score += 100;
    } else if (label.startsWith(word)) {
      score += 60;
    } else if (label.includes(word)) {
      score += 40;
    }

    for (const keyword of entry.keywords) {
      if (keyword === word) {
        score += 30;
      } else if (keyword.startsWith(word)) {
        score += 15;
      } else if (keyword.includes(word)) {
        score += 8;
      }
    }
  }

  if (score === 0) return 0;

  if (entry.type === "topic") score += 5;
  else if (entry.type === "page") score += 4;
  else if (entry.type === "subcategory") score += 3;

  return score;
}

export function search(query: string, limit = 8): SearchResult[] {
  if (!query.trim()) return [];

  const index = getIndex();
  const queryWords = query.toLowerCase().trim().split(/\s+/);

  const results: SearchResult[] = [];

  for (const entry of index) {
    const matchScore = scoreMatch(entry, queryWords);
    if (matchScore > 0) {
      results.push({
        type: entry.type,
        label: entry.label,
        description: entry.description,
        path: entry.path,
        matchScore,
      });
    }
  }

  results.sort((a, b) => b.matchScore - a.matchScore);

  const seen = new Set<string>();
  const unique: SearchResult[] = [];
  for (const r of results) {
    const key = `${r.label}|${r.path}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(r);
    }
    if (unique.length >= limit) break;
  }

  return unique;
}
