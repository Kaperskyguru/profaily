import type { CaptureResult } from "posthog-js";
import { analyticsEnabled, createAnalyticsConfig, prepareAnalyticsEvent, sanitizeAnalyticsUrl, shouldCaptureCta } from "./analytics";
import { isAppLink, isOAuthStartLink, withCampaignParams } from "./links";

type CaptureClient = {
  capture: (
    event: string,
    properties?: Record<string, unknown>,
    options?: { transport?: "sendBeacon"; send_instantly?: boolean },
  ) => void;
};

let starting: Promise<CaptureClient | null> | null = null;

/** Pageviews and CTA clicks. Wired from the existing client islands so the static HTML is unchanged. */
export function bindLandingAnalytics(): () => void {
  let remove = () => {};
  let cancelled = false;
  startLandingAnalytics().then((client) => {
    if (cancelled || !client) return;
    const onClick = (event: MouseEvent) => {
      if (!shouldCaptureCta(event)) return;
      captureCtaClick(client, event);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    remove = () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  });
  return () => {
    cancelled = true;
    remove();
  };
}

/**
 * Loads posthog-js once, in the browser. No key or no host and this returns null
 * without importing the library, so a build without the env vars never talks to PostHog.
 */
export function startLandingAnalytics(): Promise<CaptureClient | null> {
  if (starting) return starting;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  if (!analyticsEnabled(key, host) || !key || !host) {
    starting = Promise.resolve(null);
    return starting;
  }
  starting = import("posthog-js/dist/module.no-external")
    .then(({ default: posthog }) => {
      const options = createAnalyticsConfig(() => window.location.search);
      posthog.init(key, {
        api_host: host,
        ...options,
        // CaptureResult is the SDK's event. We only read and return plain data.
        before_send: (event: CaptureResult) => prepareAnalyticsEvent(event, window.location.search) as CaptureResult | null,
      });
      return posthog;
    })
    .catch(() => null);
  return starting;
}

/** App and OAuth links only. The destination keeps campaign params and drops tz and click ids. */
export function captureCtaClick(client: CaptureClient, event: MouseEvent): void {
  const node = event.target;
  const el = node instanceof Element ? node : node instanceof Node ? node.parentElement : null;
  const anchor = el?.closest("a[href]");
  if (!(anchor instanceof HTMLAnchorElement)) return;
  const href = anchor.href;
  if (!isAppLink(href) && !isOAuthStartLink(href)) return;
  try {
    client.capture(
      "cta_clicked",
      {
        destination: sanitizeAnalyticsUrl(withCampaignParams(href, window.location.search)),
        destination_kind: isOAuthStartLink(href) ? "oauth" : "app",
      },
      { transport: "sendBeacon", send_instantly: true },
    );
  } catch {
    /* a failed capture must not stop the link */
  }
}
