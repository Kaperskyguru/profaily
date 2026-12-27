import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Submagic, checklist layout. Submagic cells come from Submagic's own help center, API and MCP docs,
 * product pages and pricing page (research notes in research/compare/submagic.md, checked 27 Dec 2026). A feature
 * its pages don't show is left out and renders as a cross.
 */
export const submagic: ChecklistComparison = {
  kind: "checklist",
  slug: "submagic-alternative",
  rival: "Submagic",
  meta: {
    title: "Submagic Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Submagic for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 27, 2026",
  hero: {
    lede:
      "Submagic is an AI editor that turns raw footage into captioned shorts, and it can publish them too. Profaily is the video-first scheduler for social media managers and video teams: the week's videos go to TikTok, Reels and Shorts from one calendar, each checked before it's booked.",
  },
  verdict:
    "For a video team, Profaily keeps the week's videos on one calendar, and each new video takes the next free slot in your queue. A file TikTok or Instagram would refuse is fixed with one tap. If one platform fails, you get an email and retry just that one. On Profaily's Business plan, an Editor's video waits for a Producer or Admin before it goes out.",
  workflow: {
    title: "One finished product video, to TikTok, Reels and Shorts",
    lede: "Say you're a social media manager posting a client's finished product video. Here's that one video going to TikTok, Reels and Shorts in each tool, based on Submagic's own help pages and docs.",
    them: [
      "Upload or edit the video in Submagic, then export it.",
      "Open the video's Publish tab, where your connected accounts are listed.",
      "Turn on each platform, and pick Reel or Story for Instagram.",
      "Check the caption, title and tags its AI fills in for each platform.",
      "Publish now, or pick a date and time on Pro or Business.",
    ],
    us: [
      "Upload the video once, on your phone or computer.",
      "Each platform gets its own tab, or keep the text in sync.",
      "Every platform is checked and marked Ready, or told what to fix.",
      "Too big for Instagram or the wrong frame rate for TikTok? One tap fixes it.",
      "If one platform fails, retry that one. The rest stay posted.",
    ],
  },
  cells: {
    scheduling: { mark: "yes", text: "Pick a date and time, on Pro and Business" },
    import: { mark: "partial", text: "Auto-edits videos dropped in a Google Drive folder" },
    // TikTok: care.submagic.co how-to-publish article, docs.submagic.co publish-project (checked 2026-12-27)
    tiktok: { mark: "yes", text: "Publish now or schedule" },
    // Instagram: submagic.co/instagram-post-scheduler (checked 2026-12-27)
    instagram: { mark: "yes", text: "Reels or Stories" },
    // YouTube: submagic.co/social-media-scheduler FAQ (checked 2026-12-27)
    youtube: { mark: "yes", text: "Shorts" },
    // Facebook: submagic.canny.io/changelog (June 8, 2026), publish API, submagic.co/facebook-post-scheduler "Facebook Reels are the supported format" (checked 2026-12-27)
    facebook: { mark: "partial", text: "Reels only" },
    captions: { mark: "yes", text: "AI fills each platform's caption; you edit it" },
    ytTitle: { mark: "yes", text: "Its own title, filled in by AI" },
    status: { mark: "partial", text: "Failed posts carry an error message, in its API" },
    team: { mark: "yes", text: "Shared workspaces, on Business" },
    mcp: { mark: "yes", text: "Submagic MCP for Claude and ChatGPT" },
  },
};
