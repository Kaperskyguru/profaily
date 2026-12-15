import assert from "node:assert/strict";
import { analyticsEnabled, createAnalyticsConfig, prepareAnalyticsEvent, sanitizeAnalyticsUrl, shouldCaptureCta, type AnalyticsEvent } from "./analytics";

function forbiddenKeys(value: unknown, path = ""): string[] {
  if (!value || typeof value !== "object") return [];
  const hits: string[] = [];
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    const here = path ? `${path}.${key}` : key;
    if (key === "$set" || key === "$set_once" || key === "$unset" || key.startsWith("$initial_")) hits.push(here);
    hits.push(...forbiddenKeys(child, here));
  }
  return hits;
}

const search = "?utm_source=qa&utm_medium=cpc&utm_campaign=launch-week&utm_term=scheduler&utm_content=hero&ref=newsletter&fbclid=drop&gclid=drop";

const pageview: AnalyticsEvent = {
  uuid: "018f2c3a-7b10-7c1a-8a55-6b1d0e5f9a10",
  event: "$pageview",
  properties: {
    token: "phc_landing_test",
    $current_url: "https://useprofaily.com/?utm_source=qa&fbclid=drop&utm_campaign=launch-week&gclid=drop",
    $referrer: "https://news.ycombinator.com/item?id=1",
    $browser: "Chrome",
    utm_source: "from-sdk",
    fbclid: "drop",
    gclid: "drop",
    utm_id: "not-whitelisted",
    $initial_utm_source: "qa",
    $set: { email: "person@example.com" },
    $set_once: { $initial_utm_source: "qa", $initial_ref: "newsletter" },
  },
  $set: { name: "A Person" },
  $set_once: { $initial_utm_campaign: "launch-week" },
};

const clean = prepareAnalyticsEvent(pageview, search);
assert.ok(clean);
assert.equal(clean.event, "$pageview");
assert.equal(clean.properties?.token, "phc_landing_test");
assert.equal(clean.properties?.$browser, "Chrome");
assert.equal(clean.properties?.utm_source, "qa");
assert.equal(clean.properties?.utm_medium, "cpc");
assert.equal(clean.properties?.utm_campaign, "launch-week");
assert.equal(clean.properties?.utm_term, "scheduler");
assert.equal(clean.properties?.utm_content, "hero");
assert.equal(clean.properties?.ref, "newsletter");
assert.equal(clean.properties?.fbclid, undefined);
assert.equal(clean.properties?.gclid, undefined);
assert.equal(clean.properties?.utm_id, undefined);
assert.equal(clean.properties?.$initial_utm_source, undefined);
assert.equal(clean.$set, undefined);
assert.equal(clean.$set_once, undefined);
assert.deepEqual(forbiddenKeys(clean), []);
assert.equal(String(clean.properties?.$current_url).includes("fbclid"), false);
assert.equal(String(clean.properties?.$current_url).includes("gclid"), false);
assert.equal(new URL(String(clean.properties?.$current_url)).searchParams.get("utm_source"), "qa");
assert.equal(new URL(String(clean.properties?.$current_url)).searchParams.get("utm_campaign"), "launch-week");
assert.equal(String(clean.properties?.$referrer).includes("id="), false);
assert.equal(JSON.stringify(clean).includes("$set"), false);
assert.equal(JSON.stringify(clean).includes("$initial_"), false);
assert.equal(JSON.stringify(clean).includes("person@example.com"), false);

assert.equal(prepareAnalyticsEvent({ event: "$identify", properties: { token: "t", $set: { email: "a@b.c" } }, $set: { email: "a@b.c" } }, search), null);
assert.equal(prepareAnalyticsEvent({ event: "$set", properties: { token: "t" }, $set_once: { $initial_utm_source: "qa" } }, search), null);

const click = prepareAnalyticsEvent(
  {
    event: "cta_clicked",
    properties: {
      token: "phc_landing_test",
      destination: "https://api.useprofaily.com/api/v1/auth/google?utm_source=qa&tz=America%2FLos_Angeles&fbclid=drop",
      destination_kind: "oauth",
    },
  } as AnalyticsEvent,
  search,
);
assert.ok(click);
assert.equal(click.properties?.destination_kind, "oauth");
const destination = new URL(String(click.properties?.destination));
assert.equal(destination.searchParams.get("tz"), null);
assert.equal(destination.searchParams.get("fbclid"), null);
assert.equal(destination.searchParams.get("utm_source"), "qa");
assert.equal(click.properties?.utm_source, "qa");
assert.deepEqual(forbiddenKeys(click), []);

const bare = "https://useprofaily.com/?utm_source=qa";
assert.equal(sanitizeAnalyticsUrl(bare), bare);
assert.equal(sanitizeAnalyticsUrl("not a url"), "not a url");
assert.equal(prepareAnalyticsEvent({ event: "$pageview", properties: { token: "t", $current_url: bare } } as AnalyticsEvent, "")?.properties?.utm_source, undefined);

assert.equal(analyticsEnabled(undefined, "https://example.test"), false);
assert.equal(analyticsEnabled("phc_test", undefined), false);
assert.equal(analyticsEnabled("  ", "https://example.test"), false);
assert.equal(analyticsEnabled("phc_test", "http://127.0.0.1:9"), true);

const config = createAnalyticsConfig(() => search);
assert.equal(config.cookieless_mode, "always");
assert.equal(config.persistence, "memory");
assert.equal(config.person_profiles, "identified_only");
assert.equal(config.autocapture, false);
assert.equal(config.capture_pageview, true);
assert.equal(config.capture_pageleave, false);
assert.equal(config.disable_session_recording, true);
assert.equal(config.disable_external_dependency_loading, true);
assert.equal(config.advanced_disable_feature_flags, true);
assert.equal(config.internal_or_test_user_hostname, null);
assert.equal(config.save_campaign_params, false);
assert.deepEqual(config.custom_campaign_params, ["ref"]);
assert.equal("api_host" in config, false);
const viaConfig = config.before_send(pageview);
assert.ok(viaConfig);
assert.deepEqual(forbiddenKeys(viaConfig), []);
assert.equal(viaConfig.properties?.utm_source, "qa");
assert.equal(viaConfig.properties?.ref, "newsletter");
assert.equal(config.before_send({ event: "$identify", properties: { token: "t" }, $set_once: { $initial_utm_source: "qa" } }), null);

assert.equal(shouldCaptureCta({ type: "click", button: 0 }), true);
assert.equal(shouldCaptureCta({ type: "auxclick", button: 1 }), true);
assert.equal(shouldCaptureCta({ type: "auxclick", button: 2 }), false);
assert.equal(shouldCaptureCta({ type: "auxclick", button: 0 }), false);
assert.equal(shouldCaptureCta({ type: "contextmenu", button: 2 }), false);

function taggedPage(search: string, extra: Record<string, unknown> = {}): AnalyticsEvent {
  return {
    event: "$pageview",
    properties: {
      token: "t",
      $current_url: `https://useprofaily.com/${search}`,
      ...extra,
    },
  };
}

function param(event: AnalyticsEvent | null, key: string, field = "$current_url"): string | null {
  return new URL(String(event?.properties?.[field])).searchParams.get(key);
}

const newsletterSearch = "?utm_campaign=NewsLetter&ref=NewsLetter&fbclid=drop&utm_id=nope";
const newsletterEvent = taggedPage(newsletterSearch, { fbclid: "drop", utm_id: "nope", utm_campaign: "From-SDK" });
const newsletter = prepareAnalyticsEvent(newsletterEvent, newsletterSearch);
assert.ok(newsletter);
assert.equal(newsletter.properties?.utm_campaign, "newsletter");
assert.equal(newsletter.properties?.ref, "newsletter");
assert.equal(param(newsletter, "utm_campaign"), "newsletter");
assert.equal(param(newsletter, "ref"), "newsletter");
assert.equal(newsletter.properties?.fbclid, undefined);
assert.equal(newsletter.properties?.utm_id, undefined);
assert.equal(String(newsletter.properties?.$current_url).includes("fbclid"), false);
assert.equal(String(newsletter.properties?.$current_url).includes("utm_id"), false);
const newsletterConfig = createAnalyticsConfig(() => newsletterSearch);
const newsletterSent = newsletterConfig.before_send(newsletterEvent);
assert.ok(newsletterSent);
assert.equal(newsletterSent.properties?.utm_campaign, "newsletter");
assert.equal(newsletterSent.properties?.ref, "newsletter");
assert.equal(param(newsletterSent, "utm_campaign"), "newsletter");
assert.equal(param(newsletterSent, "ref"), "newsletter");

const spaced = new URLSearchParams();
spaced.set("utm_source", "  NewsLetter  ");
spaced.set("utm_medium", "   ");
const spacedSearch = `?${spaced.toString()}`;
const spacedEvent = prepareAnalyticsEvent(taggedPage(spacedSearch), spacedSearch);
assert.ok(spacedEvent);
assert.equal(spacedEvent.properties?.utm_source, "newsletter");
assert.equal(param(spacedEvent, "utm_source"), "newsletter");
assert.equal(spacedEvent.properties?.utm_medium, undefined);
assert.equal(param(spacedEvent, "utm_medium"), null);

const rejected = new URLSearchParams();
rejected.set("utm_source", "bad value");
rejected.set("utm_medium", "100%");
rejected.set("utm_campaign", "a+b");
rejected.set("utm_term", "a/b");
rejected.set("utm_content", "a.b_c-d");
rejected.set("ref", "ok");
const rejectedSearch = `?${rejected.toString()}`;
const rejectedEvent = prepareAnalyticsEvent(taggedPage(rejectedSearch, { gclid: "drop" }), rejectedSearch);
assert.ok(rejectedEvent);
assert.equal(rejectedEvent.properties?.utm_source, undefined);
assert.equal(rejectedEvent.properties?.utm_medium, undefined);
assert.equal(rejectedEvent.properties?.utm_campaign, undefined);
assert.equal(rejectedEvent.properties?.utm_term, undefined);
assert.equal(param(rejectedEvent, "utm_source"), null);
assert.equal(param(rejectedEvent, "utm_medium"), null);
assert.equal(param(rejectedEvent, "utm_campaign"), null);
assert.equal(param(rejectedEvent, "utm_term"), null);
assert.equal(rejectedEvent.properties?.utm_content, "a.b_c-d");
assert.equal(param(rejectedEvent, "utm_content"), "a.b_c-d");
assert.equal(rejectedEvent.properties?.ref, "ok");
assert.equal(param(rejectedEvent, "ref"), "ok");
assert.equal(rejectedEvent.properties?.gclid, undefined);

const hundred = "a".repeat(100);
const hundredOne = "b".repeat(101);
const lengthSearch = `?utm_source=${hundred}&utm_medium=${hundredOne}`;
const lengthEvent = prepareAnalyticsEvent(taggedPage(lengthSearch), lengthSearch);
assert.ok(lengthEvent);
assert.equal(lengthEvent.properties?.utm_source, hundred);
assert.equal(param(lengthEvent, "utm_source"), hundred);
assert.equal(lengthEvent.properties?.utm_medium, undefined);
assert.equal(param(lengthEvent, "utm_medium"), null);

const emptySearch = "?utm_campaign=&utm_term=kept";
const emptyEvent = prepareAnalyticsEvent(taggedPage(emptySearch, { ref: "" }), emptySearch);
assert.ok(emptyEvent);
assert.equal(emptyEvent.properties?.utm_campaign, undefined);
assert.equal(param(emptyEvent, "utm_campaign"), null);
assert.equal(emptyEvent.properties?.ref, undefined);
assert.equal(emptyEvent.properties?.utm_term, "kept");

const firstBad = "?utm_source=bad%20value&utm_source=ok";
const firstBadEvent = prepareAnalyticsEvent(taggedPage(firstBad), firstBad);
assert.ok(firstBadEvent);
assert.equal(firstBadEvent.properties?.utm_source, undefined);
assert.equal(param(firstBadEvent, "utm_source"), null);

const ctaQuery = new URLSearchParams();
ctaQuery.set("utm_campaign", "NewsLetter");
ctaQuery.set("utm_source", "bad value");
const ctaSearch = `?${ctaQuery.toString()}`;
const ctaDestination = new URL("https://api.useprofaily.com/api/v1/auth/google");
ctaDestination.searchParams.set("utm_campaign", "NewsLetter");
ctaDestination.searchParams.set("utm_source", "bad value");
ctaDestination.searchParams.set("tz", "America/Los_Angeles");
ctaDestination.searchParams.set("fbclid", "drop");
const cta = prepareAnalyticsEvent(
  {
    event: "cta_clicked",
    properties: {
      token: "t",
      destination: ctaDestination.toString(),
      destination_kind: "oauth",
      utm_campaign: "From-SDK",
    },
  } as AnalyticsEvent,
  ctaSearch,
);
assert.ok(cta);
assert.equal(cta.properties?.destination_kind, "oauth");
assert.equal(cta.properties?.utm_campaign, "newsletter");
assert.equal(cta.properties?.utm_source, undefined);
assert.equal(param(cta, "utm_campaign", "destination"), "newsletter");
assert.equal(param(cta, "utm_source", "destination"), null);
assert.equal(param(cta, "tz", "destination"), null);
assert.equal(param(cta, "fbclid", "destination"), null);
const ctaSent = createAnalyticsConfig(() => ctaSearch).before_send({
  event: "cta_clicked",
  properties: {
    token: "t",
    destination: ctaDestination.toString(),
    destination_kind: "oauth",
  },
});
assert.ok(ctaSent);
assert.equal(ctaSent.properties?.utm_campaign, "newsletter");
assert.equal(param(ctaSent, "utm_campaign", "destination"), "newsletter");
assert.equal(ctaSent.properties?.utm_source, undefined);

console.log("analytics tests passed");
