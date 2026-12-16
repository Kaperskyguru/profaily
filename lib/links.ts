import { isSoon } from "@/content/channels";
/** The app lives on its own subdomain; every CTA and legal link points there. */
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.useprofaily.com"
).replace(/\/$/, "");

/** The API that starts each sign-in provider (same as the app's oauthUrl, frontend/lib/auth.ts). */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://api.useprofaily.com/api/v1").replace(/\/$/, "");

export type OAuthProvider = "google" | "tiktok" | "instagram" | "facebook";
/** The app's order and labels (frontend/lib/data.ts OAUTH_PROVIDER_ORDER / OAUTH_PROVIDER_LABEL). */
export const OAUTH_PROVIDERS = ([
  { id: "google", label: "Google" },
  { id: "tiktok", label: "TikTok" },
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
  // Instagram and Facebook sign-in stay hidden until Meta approves each (content/channels.ts).
] as { id: OAuthProvider; label: string }[]).filter((p) => !isSoon(p.id));

/**
 * Campaign keys marketing asked us to keep. Anything else on the landing URL
 * (fbclid, gclid, and the rest) stays on the page and is not copied forward.
 */
export const CAMPAIGN_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "ref",
] as const;
export type CampaignParam = (typeof CAMPAIGN_PARAMS)[number];

/**
 * The API's campaign-tag rule. Trim, lowercase, then keep the value only
 * when it matches `^[a-z0-9._-]{1,100}$`. Anything else is dropped.
 */
const CAMPAIGN_VALUE = /^[a-z0-9._-]{1,100}$/;

export function normalizeCampaignValue(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  return CAMPAIGN_VALUE.test(normalized) ? normalized : null;
}

const OAUTH_PROVIDER_IDS = new Set<string>(["google", "tiktok", "instagram", "facebook"]);

function safeUrl(value: string): URL | null {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function basePath(url: URL): string {
  return url.pathname.replace(/\/$/, "");
}

/** First non-empty value for each whitelisted key, in CAMPAIGN_PARAMS order. */
export function campaignParamsFrom(search: string): [CampaignParam, string][] {
  const query = new URLSearchParams(search);
  const found: [CampaignParam, string][] = [];
  for (const key of CAMPAIGN_PARAMS) {
    const value = query.get(key);
    if (value == null || value.trim() === "") continue;
    found.push([key, value]);
  }
  return found;
}

/** A link whose host is the app (NEXT_PUBLIC_APP_URL), including /auth/register and the legal pages. */
export function isAppLink(href: string, appUrl: string = APP_URL): boolean {
  const app = safeUrl(appUrl);
  const url = safeUrl(href);
  if (!app || !url || url.origin !== app.origin) return false;
  const prefix = basePath(app);
  if (prefix === "") return true;
  const path = basePath(url);
  return path === prefix || path.startsWith(`${prefix}/`);
}

/** `${API_URL}/auth/{google|tiktok|instagram|facebook}`, ignoring any query string. */
export function isOAuthStartLink(href: string, apiUrl: string = API_URL): boolean {
  const api = safeUrl(apiUrl);
  const url = safeUrl(href);
  if (!api || !url || url.origin !== api.origin) return false;
  const prefix = `${basePath(api)}/auth/`;
  const path = basePath(url);
  if (!path.startsWith(prefix)) return false;
  return OAUTH_PROVIDER_IDS.has(path.slice(prefix.length));
}

/**
 * Appends the whitelisted params from `search` to an app or OAuth href.
 * Returns `href` unchanged when `search` has none of those keys, or when the
 * link is not one of those destinations, so prerendered markup can stay as built.
 */
export function withCampaignParams(href: string, search: string): string {
  const params = campaignParamsFrom(search);
  if (params.length === 0) return href;
  if (!isAppLink(href) && !isOAuthStartLink(href)) return href;
  const url = safeUrl(href);
  if (!url) return href;
  let changed = false;
  for (const [key, value] of params) {
    if (url.searchParams.get(key) === value) continue;
    url.searchParams.set(key, value);
    changed = true;
  }
  return changed ? url.toString() : href;
}

/** OAuth start URL. Pass the page search to append campaign params; omit it and the URL matches the static link. */
export const oauthUrl = (provider: OAuthProvider, search = "") =>
  withCampaignParams(`${API_URL}/auth/${provider}`, search);

/**
 * Where a company sets itself up as a Profaily Platform partner (the app's /platform/signup): signed-in only, so the
 * app sends a visitor through Google sign-in and back here with the choice kept.
 */
export const platformSignup = (choice: { plan?: "sandbox" | "launch" | "scale"; interval?: "month" | "year"; assisted?: boolean } = {}): string => {
  const q = new URLSearchParams();
  if (choice.plan && choice.plan !== "sandbox") q.set("plan", choice.plan);
  if (choice.interval === "year") q.set("interval", "year");
  if (choice.assisted) q.set("assisted", "1");
  const query = q.toString();
  return `${APP_URL}/platform/signup${query ? `?${query}` : ""}`;
};

export const links = {
  app: `${APP_URL}/`,
  register: `${APP_URL}/auth/register`,
  login: `${APP_URL}/auth/login`,
  privacy: `${APP_URL}/privacy`,
  terms: `${APP_URL}/terms`,
  deletion: `${APP_URL}/deletion`,
  /** The public roadmap: what is coming, with an upvote on each. */
  roadmap: `${APP_URL}/roadmap`,
  /** Better Stack (Better Uptime) status page for the app and API. */
  status: "https://status.useprofaily.com",
};
