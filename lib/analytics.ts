import { CAMPAIGN_PARAMS, normalizeCampaignValue, type CampaignParam } from "./links";

/**
 * Click ids PostHog copies off the URL by default. They are not campaign params,
 * so they are removed from event properties. URLs are reduced to CAMPAIGN_PARAMS
 * whether or not the id is in this set.
 */
const CLICK_IDS = new Set([
  "gad_source",
  "mc_cid",
  "gclid",
  "gclsrc",
  "dclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
  "twclid",
  "li_fat_id",
  "igshid",
  "ttclid",
  "rdt_cid",
  "epik",
  "qclid",
  "sccid",
  "irclid",
  "_kx",
  "gad_campaignid",
]);

const ALLOWED_EVENTS = new Set(["$pageview", "cta_clicked"]);

export type AnalyticsEvent = {
  uuid?: string;
  event: string;
  properties?: Record<string, unknown>;
  timestamp?: Date;
  $set?: unknown;
  $set_once?: unknown;
  $unset?: unknown;
};

/** Fields the SDK hands to before_send. Extra keys (uuid, timestamp) are kept by the scrub. */
type IncomingEvent = {
  event: string;
  properties?: Record<string, any>;
  $set?: unknown;
  $set_once?: unknown;
  $unset?: unknown;
};

export function analyticsEnabled(key: string | undefined, host: string | undefined): boolean {
  return Boolean(key?.trim() && host?.trim());
}

/**
 * A primary click counts. auxclick counts only the middle button, so a right-click
 * that opens the context menu is not a CTA.
 */
export function shouldCaptureCta(event: { type: string; button: number }): boolean {
  if (event.type === "auxclick") return event.button === 1;
  return event.type === "click";
}

/**
 * Keeps the first value of each whitelisted campaign key, after
 * `normalizeCampaignValue`, and drops every other query param. A key whose
 * value fails that rule is removed. Other strings pass through.
 */
export function sanitizeAnalyticsUrl(value: string): string {
  if (!value.includes("://")) return value;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return value;
  }
  if (!url.search) return value;
  const keep = new URLSearchParams();
  const seen = new Set<string>();
  let changed = false;
  for (const [key, param] of url.searchParams) {
    if (!(CAMPAIGN_PARAMS as readonly string[]).includes(key) || seen.has(key)) {
      changed = true;
      continue;
    }
    seen.add(key);
    const normalized = normalizeCampaignValue(param);
    if (normalized == null) {
      changed = true;
      continue;
    }
    if (normalized !== param) changed = true;
    keep.append(key, normalized);
  }
  if (!changed) return value;
  url.search = keep.toString();
  return url.toString();
}

function isPersonWrite(key: string): boolean {
  return key === "$set" || key === "$set_once" || key === "$unset" || key.startsWith("$initial_");
}

function isStrippedCampaignKey(key: string): boolean {
  if ((CAMPAIGN_PARAMS as readonly string[]).includes(key)) return false;
  return key.startsWith("utm_") || CLICK_IDS.has(key);
}

function scrubValue(value: unknown): unknown {
  if (typeof value === "string") return sanitizeAnalyticsUrl(value);
  if (!value || typeof value !== "object") return value;
  if (value instanceof Date) return value;
  if (Array.isArray(value)) return value.map(scrubValue);
  const out: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    if (isPersonWrite(key)) continue;
    out[key] = scrubValue(child);
  }
  return out;
}

/**
 * Pageviews and CTA clicks only. Person writes are removed so a landing event
 * cannot set `$initial_utm_*` ahead of the server. Campaign values are copied
 * onto the event as properties, not as `$set` / `$set_once`. Each allowlisted
 * value is trimmed, lowercased, and kept only when it matches the API charset.
 */
export function prepareAnalyticsEvent(event: IncomingEvent, search: string): AnalyticsEvent | null {
  if (!ALLOWED_EVENTS.has(event.event)) return null;
  const next = scrubValue(event) as AnalyticsEvent;
  const properties: Record<string, unknown> = { ...(next.properties ?? {}) };
  for (const key of Object.keys(properties)) {
    if (isPersonWrite(key) || isStrippedCampaignKey(key)) delete properties[key];
  }
  const query = new URLSearchParams(search);
  for (const key of CAMPAIGN_PARAMS) {
    const raw = query.has(key) ? query.get(key) ?? "" : properties[key];
    if (!query.has(key) && !Object.prototype.hasOwnProperty.call(properties, key)) continue;
    const normalized = normalizeCampaignValue(raw);
    if (normalized == null) delete properties[key];
    else properties[key] = normalized;
  }
  next.properties = properties;
  delete next.$set;
  delete next.$set_once;
  delete next.$unset;
  return next;
}

export type AnalyticsInitConfig = {
  cookieless_mode: "always";
  persistence: "memory";
  person_profiles: "identified_only";
  autocapture: false;
  capture_pageview: true;
  capture_pageleave: false;
  disable_session_recording: true;
  disable_surveys: true;
  disable_external_dependency_loading: true;
  advanced_disable_feature_flags: true;
  capture_exceptions: false;
  capture_performance: false;
  internal_or_test_user_hostname: null;
  custom_campaign_params: ["ref"];
  request_batching: false;
  save_campaign_params: false;
  save_referrer: true;
  before_send: (event: AnalyticsEvent) => AnalyticsEvent | null;
};

/**
 * Shared init options. The host and project token are passed separately so they
 * only ever come from NEXT_PUBLIC_POSTHOG_HOST and NEXT_PUBLIC_POSTHOG_KEY.
 * `readSearch` is called per event, from the page URL at send time.
 */
export function createAnalyticsConfig(readSearch: () => string): AnalyticsInitConfig {
  return {
    // Cookieless mode never uses cookies, localStorage, or sessionStorage.
    // Memory persistence is the same guarantee for the in-page distinct id.
    cookieless_mode: "always",
    persistence: "memory",
    // Anonymous events stay personless until identify(). This site never calls it.
    person_profiles: "identified_only",
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_feature_flags: true,
    capture_exceptions: false,
    capture_performance: false,
    // A defaults snapshot would mark localhost as an internal user and turn person processing on.
    internal_or_test_user_hostname: null,
    custom_campaign_params: ["ref"],
    request_batching: false,
    // Off, matching the app. before_send copies the allowlist onto the event.
    // Leaving this on would let the SDK build $initial_utm_* itself.
    save_campaign_params: false,
    save_referrer: true,
    before_send: (event) => prepareAnalyticsEvent(event, readSearch()),
  };
}

export type { CampaignParam };
