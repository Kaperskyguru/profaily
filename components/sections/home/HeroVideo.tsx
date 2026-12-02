"use client";
import { useEffect, useState } from "react";
import { clipUrl, posterUrl, useNarrow } from "@/lib/media";

/**
 * The hero's product recording. The page paints its finished frame (a small WebP) first; the recording itself starts
 * loading only after the page has finished loading, and always plays on its own (Solomon, 2 Dec 2026: no Play button,
 * even on a slow connection). Under reduced motion the finished frame stays.
 */
export function HeroVideo() {
  const narrow = useNarrow();
  const [reduce, setReduce] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const go = () => setReady(true);
    if (document.readyState === "complete") {
      const t = window.setTimeout(go, 600);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  const play = !reduce && ready;
  const still = reduce ? "hero-publish-done" : "hero-publish-poster";
  const alt = "Profaily composer: a video previewed on YouTube Shorts, TikTok, Instagram Reels and Facebook Reels, then published to all channels";

  return (
    <>
      {play ? (
        <video autoPlay muted loop playsInline preload="auto" poster={posterUrl(still, narrow)} aria-label={alt}>
          <source src={clipUrl("hero-publish", narrow)} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- the recording's finished frame, until the recording is allowed to load
        <img src={posterUrl(still, narrow)} alt={alt} width="1600" height="1000" decoding="async" fetchPriority="high" />
      )}
    </>
  );
}
