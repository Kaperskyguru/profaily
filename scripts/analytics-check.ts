/**
 * Proves the production build forwards campaign params and that PostHog capture
 * stays on the configured host. The build must set NEXT_PUBLIC_POSTHOG_KEY and
 * NEXT_PUBLIC_POSTHOG_HOST to a host this script intercepts (http://127.0.0.1:9).
 * Nothing is sent to a real PostHog project.
 *
 *   NEXT_PUBLIC_POSTHOG_KEY=phc_landing_test NEXT_PUBLIC_POSTHOG_HOST=http://127.0.0.1:9 yarn build
 *   npx next start -p 3004
 *   BASE_URL=http://localhost:3004 yarn analytics-check
 */
import { mkdirSync } from "node:fs";
import { gunzipSync, inflateSync } from "node:zlib";
import { chromium, type Request } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3004";
const APP = "https://app.useprofaily.com";
const HUMAN_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const TAGGED = "/?utm_source=qa&utm_medium=cpc&utm_campaign=launch-week&utm_term=scheduler&utm_content=hero&ref=newsletter&fbclid=drop-me&gclid=drop-me";
const results: [string, boolean, string?][] = [];
const check = (name: string, ok: boolean, info?: string) => {
  results.push([name, ok, info]);
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${info ? " — " + info : ""}`);
};

const POSTHOG_HOSTS = ["posthog.com", "i.posthog.com", "us.i.posthog.com", "eu.i.posthog.com", "us-assets.i.posthog.com", "eu-assets.i.posthog.com"];

function isRealPostHog(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return POSTHOG_HOSTS.some((item) => host === item || host.endsWith(`.${item}`));
  } catch {
    return false;
  }
}

function decodeBody(body: Buffer, contentType: string, url: string): unknown {
  const text = body.toString("utf8");
  const attempts: string[] = [];
  const tryParse = (raw: string) => {
    attempts.push(raw.slice(0, 80));
    return JSON.parse(raw);
  };
  try {
    return tryParse(text);
  } catch { /* not plain json */ }
  try {
    return tryParse(gunzipSync(body).toString("utf8"));
  } catch { /* not gzip */ }
  try {
    return tryParse(inflateSync(body).toString("utf8"));
  } catch { /* not deflate */ }
  try {
    const encoded = text.startsWith("data=") ? decodeURIComponent(text.slice(5)) : text.trim();
    return tryParse(Buffer.from(encoded, "base64").toString("utf8"));
  } catch { /* not base64 json */ }
  throw new Error(`could not decode ${contentType} ${url} bytes=${body.length} head=${body.subarray(0, 24).toString("hex")} text=${attempts[0] ?? ""}`);
}

type Captured = { url: string; event: string; body: unknown };

function eventsIn(body: unknown): Record<string, unknown>[] {
  if (!body || typeof body !== "object") return [];
  const record = body as Record<string, unknown>;
  if (Array.isArray(record.batch)) return record.batch.filter((item): item is Record<string, unknown> => !!item && typeof item === "object");
  if (typeof record.event === "string") return [record];
  return [];
}

function forbiddenKeys(value: unknown, path = ""): string[] {
  if (!value || typeof value !== "object") return [];
  const hits: string[] = [];
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    const here = path ? `${path}.${key}` : key;
    if (key === "$set" || key === "$set_once" || key === "$unset" || key.startsWith("$initial_")) hits.push(`${here}`);
    hits.push(...forbiddenKeys(child, here));
  }
  return hits;
}

async function storageOf(page: import("playwright").Page) {
  return page.evaluate(async () => {
    const databases = "databases" in indexedDB ? await indexedDB.databases() : [];
    return {
      cookie: document.cookie,
      local: Object.keys(localStorage),
      session: Object.keys(sessionStorage),
      indexedDB: databases.map((db) => db.name ?? ""),
    };
  });
}

(async () => {
  mkdirSync("/opt/cursor/artifacts", { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  // PostHog treats navigator.webdriver as a bot and drops the event. A string is
  // passed so the check runs in the page as a normal visitor, not a Playwright bot.
  const hideWebdriver = "Object.defineProperty(navigator, 'webdriver', { get: () => false });";
  const leaks: string[] = [];
  const captured: Captured[] = [];
  const outbound: string[] = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, userAgent: HUMAN_UA });
    await context.addInitScript(hideWebdriver);
    const page = await context.newPage();
    page.on("request", (request) => {
      if (isRealPostHog(request.url())) leaks.push(request.url());
    });
    await page.route("**/*", async (route) => {
      const request = route.request();
      const url = request.url();
      if (isRealPostHog(url)) {
        leaks.push(url);
        await route.abort();
        return;
      }
      let host = "";
      try { host = new URL(url).host; } catch { /* ignore */ }
      if (host === "127.0.0.1:9") {
        const raw = request.postDataBuffer();
        if (raw && raw.length > 0 && request.method() !== "GET") {
          try {
            const body = decodeBody(raw, request.headers()["content-type"] ?? "", url);
            for (const event of eventsIn(body)) {
              captured.push({ url, event: String(event.event ?? ""), body: event });
            }
          } catch (error) {
            captured.push({ url, event: "UNDECODED", body: String(error) });
          }
        }
        await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
        return;
      }
      if (url.startsWith(`${APP}/`) || url.startsWith("https://api.useprofaily.com/")) {
        outbound.push(url);
        await route.fulfill({ status: 204, body: "" });
        return;
      }
      await route.continue();
    });

    const tagged = await page.goto(BASE + TAGGED, { waitUntil: "networkidle" });
    const csp = tagged?.headers()["content-security-policy"] ?? "";
    check("csp has no script-src", !csp.includes("script-src"), csp);
    check("csp has no connect-src", !csp.includes("connect-src"), csp);

    await page.waitForFunction(() => {
      const link = document.querySelector<HTMLAnchorElement>("a.nav-cta");
      return !!link && link.href.includes("utm_source=qa") && !link.href.includes("fbclid");
    }, { timeout: 15000 });
    const registerHrefs = await page.locator("a[href*='/auth/register']").evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).href));
    check("tagged page rewrites every register href", registerHrefs.length > 0 && registerHrefs.every((href) => href.includes("utm_source=qa") && href.includes("utm_campaign=launch-week") && href.includes("ref=newsletter") && !href.includes("fbclid") && !href.includes("gclid")), registerHrefs[0]);
    const loginHref = await page.locator("a.nav-signin").first().evaluate((el) => (el as HTMLAnchorElement).href);
    check("login href carries the same params", loginHref.includes("utm_term=scheduler") && loginHref.includes("utm_content=hero") && !loginHref.includes("fbclid"), loginHref);
    const pricingHref = await page.locator("a[href='/pricing']").first().getAttribute("href");
    check("internal link unchanged", pricingHref === "/pricing", pricingHref ?? "");
    const statusHref = await page.locator("a[href*='status.useprofaily.com']").first().getAttribute("href");
    check("status link unchanged", statusHref === "https://status.useprofaily.com", statusHref ?? "");
    const privacyHref = await page.locator("a[href*='/privacy']").first().evaluate((el) => (el as HTMLAnchorElement).href);
    check("app privacy link carries utm_source", privacyHref.includes("utm_source=qa") && !privacyHref.includes("fbclid"), privacyHref);
    const oauthHref = await page.locator("a[href*='/auth/google']").first().evaluate((el) => (el as HTMLAnchorElement).href);
    check("oauth href carries utm_source", oauthHref.includes("/auth/google") && oauthHref.includes("utm_source=qa") && !oauthHref.includes("fbclid"), oauthHref);

    await page.screenshot({ path: "/opt/cursor/artifacts/landing-tagged-home.png", fullPage: false });
    const signup = page.locator("a.nav-cta").first();
    await signup.screenshot({ path: "/opt/cursor/artifacts/landing-signup-link.png" });

    const until = async (pred: () => boolean, ms = 8000) => {
      const start = Date.now();
      while (Date.now() - start < ms) {
        if (pred()) return true;
        await page.waitForTimeout(200);
      }
      return false;
    };
    await until(() => captured.some((item) => item.event === "$pageview"));
    const pageviews = captured.filter((item) => item.event === "$pageview");
    check("pageview captured on the mock host", pageviews.length > 0, pageviews.map((item) => item.event).join(",") || captured.map((item) => item.event).join(","));
    if (pageviews[0]) {
      const props = (pageviews[0].body as { properties?: Record<string, unknown> }).properties ?? {};
      const current = String(props.$current_url ?? "");
      check("pageview has whitelisted campaign properties", props.utm_source === "qa" && props.utm_campaign === "launch-week" && props.ref === "newsletter" && props.utm_medium === "cpc", JSON.stringify({ utm_source: props.utm_source, ref: props.ref }));
      check("pageview url dropped fbclid and gclid", current.includes("utm_source=qa") && !current.includes("fbclid") && !current.includes("gclid"), current);
      check("pageview has no $set or $set_once", forbiddenKeys(pageviews[0].body).length === 0, forbiddenKeys(pageviews[0].body).join(","));
      check("pageview json has no person email", !JSON.stringify(pageviews[0].body).includes("@"));
    }

    const stored = await storageOf(page);
    const cookies = await context.cookies();
    check("document.cookie empty", stored.cookie === "", stored.cookie);
    check("localStorage empty", stored.local.length === 0, stored.local.join(","));
    check("sessionStorage empty", stored.session.length === 0, stored.session.join(","));
    check("indexedDB empty", stored.indexedDB.length === 0, stored.indexedDB.join(","));
    check("no cookies on the browser context", cookies.length === 0, cookies.map((cookie) => cookie.name).join(","));

    const beforeClicks = captured.length;
    await page.locator("a[href*='/auth/google']").first().click({ noWaitAfter: true });
    await until(() => captured.slice(beforeClicks).some((item) => item.event === "cta_clicked"));
    const oauthClick = captured.slice(beforeClicks).find((item) => item.event === "cta_clicked");
    check("oauth click captured", !!oauthClick, captured.slice(beforeClicks).map((item) => item.event).join(","));
    if (oauthClick) {
      const props = (oauthClick.body as { properties?: Record<string, unknown> }).properties ?? {};
      const destination = String(props.destination ?? "");
      check("oauth destination keeps utm and drops tz and fbclid", props.destination_kind === "oauth" && destination.includes("/auth/google") && destination.includes("utm_source=qa") && !destination.includes("tz=") && !destination.includes("fbclid"), destination);
      check("oauth click has no $set_once", forbiddenKeys(oauthClick.body).length === 0, forbiddenKeys(oauthClick.body).join(","));
    }
    const oauthNav = outbound.find((url) => url.includes("/auth/google"));
    check("oauth navigation kept tz and campaign params", !!oauthNav && oauthNav.includes("utm_source=qa") && oauthNav.includes("tz=") && !oauthNav.includes("fbclid"), oauthNav ?? "");

    await page.goto(BASE + TAGGED, { waitUntil: "networkidle" });
    await page.waitForFunction(() => document.querySelector<HTMLAnchorElement>("a.nav-cta")?.href.includes("utm_source=qa"));
    const navs: string[] = [];
    page.on("request", (request: Request) => {
      if (request.url().startsWith(`${APP}/auth/register`)) navs.push(request.url());
    });
    await page.locator("a.nav-cta").first().click({ noWaitAfter: true });
    await until(() => navs.some((url) => url.includes("utm_source=qa")));
    check("signup navigation kept campaign params", navs.some((url) => url.includes("utm_source=qa") && url.includes("ref=newsletter") && !url.includes("fbclid")), navs[0] ?? "");

    const plainContext = await browser.newContext({ userAgent: HUMAN_UA });
    await plainContext.addInitScript(hideWebdriver);
    const plain = await plainContext.newPage();
    const plainCaptured: Captured[] = [];
    await plain.route("**/*", async (route) => {
      const url = route.request().url();
      if (isRealPostHog(url)) {
        leaks.push(url);
        await route.abort();
        return;
      }
      let host = "";
      try { host = new URL(url).host; } catch { /* ignore */ }
      if (host === "127.0.0.1:9") {
        const raw = route.request().postDataBuffer();
        if (raw && raw.length > 0 && route.request().method() !== "GET") {
          try {
            const body = decodeBody(raw, route.request().headers()["content-type"] ?? "", url);
            for (const event of eventsIn(body)) plainCaptured.push({ url, event: String(event.event ?? ""), body: event });
          } catch (error) {
            plainCaptured.push({ url, event: "UNDECODED", body: String(error) });
          }
        }
        await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
        return;
      }
      await route.continue();
    });
    await plain.goto(BASE + "/pricing", { waitUntil: "networkidle" });
    const plainStart = Date.now();
    while (Date.now() - plainStart < 8000 && !plainCaptured.some((item) => item.event === "$pageview")) await plain.waitForTimeout(200);
    const plainHref = await plain.locator("a.nav-cta").first().evaluate((el) => (el as HTMLAnchorElement).href);
    check("page without campaign params leaves register href unchanged", plainHref === `${APP}/auth/register`, plainHref);
    const plainView = plainCaptured.find((item) => item.event === "$pageview");
    check("untagged pageview captured", !!plainView, plainCaptured.map((item) => item.event).join(","));
    if (plainView) {
      const props = (plainView.body as { properties?: Record<string, unknown> }).properties ?? {};
      check("untagged pageview has no campaign properties", props.utm_source == null && props.ref == null && !String(props.$current_url ?? "").includes("utm_"), String(props.$current_url ?? ""));
      check("untagged pageview has no $set_once", forbiddenKeys(plainView.body).length === 0, forbiddenKeys(plainView.body).join(","));
    }
    const plainStore = await storageOf(plain);
    check("untagged page storage empty", plainStore.cookie === "" && plainStore.local.length === 0 && plainStore.session.length === 0, JSON.stringify(plainStore));

    const allEvents = [...captured, ...plainCaptured];
    check("no undecoded capture bodies", allEvents.every((item) => item.event !== "UNDECODED"), allEvents.filter((item) => item.event === "UNDECODED").map((item) => String(item.body)).join(" | "));
    check("no event carries $set or $set_once", allEvents.every((item) => item.event === "UNDECODED" || forbiddenKeys(item.body).length === 0), allEvents.flatMap((item) => forbiddenKeys(item.body)).join(","));
    check("no request reached a real PostHog host", leaks.length === 0, leaks.join(","));
    console.log("events:", allEvents.map((item) => item.event).join(", "));
  } catch (error) {
    check("analytics check", false, String(error));
  } finally {
    await browser.close();
  }
  process.exit(results.some(([, ok]) => !ok) ? 1 : 0);
})();
