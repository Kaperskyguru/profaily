/**
 * Instagram and Facebook each stay "Coming soon" until Meta approves them (the app's
 * own switches are META_APPROVED, INSTAGRAM_APPROVED and FACEBOOK_APPROVED).
 * - NEXT_PUBLIC_META_LIVE=1 turns both back into live channels (the original copy).
 * - NEXT_PUBLIC_INSTAGRAM_LIVE=1 or NEXT_PUBLIC_FACEBOOK_LIVE=1 turns on one.
 * LinkedIn is different: it is not "Coming soon" anywhere. It stays out of the site entirely (its page answers 404, it is
 * in no list and no copy) until NEXT_PUBLIC_LINKEDIN_LIVE=1 is set at build time, which is launch day
 * (docs/plans/2026-12-20-linkedin-launch-runbook.md). Its staged copy waits in `_parked/` folders.
 * Plain markdown (blog posts, help pages) does not read these switches; help/connect-facebook.md and the
 * Profaily paragraph in "post-to-tiktok-reels-shorts-at-the-same-time" assume Facebook is live.
 */
export const META_LIVE = process.env.NEXT_PUBLIC_META_LIVE === "1";
export const INSTAGRAM_LIVE = META_LIVE || process.env.NEXT_PUBLIC_INSTAGRAM_LIVE === "1";
export const FACEBOOK_LIVE = META_LIVE || process.env.NEXT_PUBLIC_FACEBOOK_LIVE === "1";
export const LINKEDIN_LIVE = process.env.NEXT_PUBLIC_LINKEDIN_LIVE === "1";
/**
 * Slack is not a channel, but it launches the same way: dark until NEXT_PUBLIC_SLACK_LIVE=1 is set at build time (its page
 * answers 404 and is in no sitemap), with its help articles marked `draft: true` until that day
 * (docs/plans/2026-12-22-slack-launch-runbook.md).
 */
export const SLACK_LIVE = process.env.NEXT_PUBLIC_SLACK_LIVE === "1";
export const SOON = "Coming soon";

/**
 * Picks the wording for the channels that are live: `both` is the original copy,
 * `instagram` names Instagram but not Facebook, `none` names only TikTok and YouTube.
 * `facebook` (Facebook but not Instagram) falls back to `none` until written.
 * `all` names LinkedIn too and is used only when all four switches are on; without it `both` stands.
 */
export const liveCopy = (v: { both: string; instagram: string; none: string; facebook?: string; all?: string }): string =>
  INSTAGRAM_LIVE && FACEBOOK_LIVE ? (LINKEDIN_LIVE && v.all ? v.all : v.both)
  : INSTAGRAM_LIVE ? v.instagram
  : FACEBOOK_LIVE ? (v.facebook ?? v.none)
  : v.none;

const joinNames = (names: string[]): string => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);

/** The live channels in a sentence: "TikTok, Instagram and YouTube". Each switch above adds its channel; none needs a copy of the sentence. */
const liveNames = (instagram: string): string =>
  joinNames(["TikTok", ...(INSTAGRAM_LIVE ? [instagram] : []), "YouTube", ...(FACEBOOK_LIVE ? ["Facebook"] : []), ...(LINKEDIN_LIVE ? ["LinkedIn"] : [])]);

/** The live channels, e.g. "TikTok, Instagram and YouTube". */
export const channels = liveNames("Instagram");

/** The same, naming Reels. */
export const channelsReels = liveNames("Instagram Reels");

/** True for a channel that is not live yet. */
export const isSoon = (key: string) => (key === "instagram" && !INSTAGRAM_LIVE) || (key === "facebook" && !FACEBOOK_LIVE);
