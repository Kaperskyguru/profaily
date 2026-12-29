import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Planable (planable.io), checklist layout. Planable cells come from Planable's own help center,
 * guides and pricing page (research notes in research/compare/planable.md, checked 29 Dec 2026).
 * A feature its docs don't show is left out and renders as a cross.
 */
export const planable: ChecklistComparison = {
  kind: "checklist",
  slug: "planable-alternative",
  rival: "Planable",
  meta: {
    title: "Planable Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Planable for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 29, 2026",
  hero: {
    lede:
      "Planable is built for agencies and brand teams that need posts approved, with comments on the post itself and a workspace for each client. Profaily is the video-first scheduler for the people who make short video. One upload goes to TikTok, Reels and Shorts, checked against each platform before you schedule.",
  },
  verdict:
    "If you film a short demo of your product every week, upload it once and it takes the next free slot in your queue. If the file is too big for Instagram or the wrong frame rate for TikTok, one tap fixes it. If YouTube refuses it, you get an email with YouTube's reason and retry only YouTube.",
  workflow: {
    title: "One product video, to TikTok, Reels and Shorts",
    lede: "Say you're a founder and this week's product demo is finished. Here's that job in each tool, based on Planable's own help center.",
    them: [
      "Create a post, pick your TikTok, Instagram and YouTube pages, and upload the video.",
      "Keep sync on for one caption, or turn it off to edit each platform. For YouTube, switch the post type to Short and add a title.",
      "TikTok posts straight to the feed from a Business account. Other accounts go through TikTok's inbox or Planable's mobile app.",
      "Planable checks size, length and dimensions against the strictest platform in the group. Frame rate isn't checked.",
      "If a platform refuses it, Planable retries, then marks it Failed with the reason. Fix it, then publish again or reschedule.",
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
    calendar: { mark: "yes", text: "Calendar view on every plan" },
    scheduling: { mark: "yes", text: "Pick a time, or a Timetable slot" },
    queue: { mark: "yes", text: "Timetable slots for each workspace" },
    drafts: { mark: "yes", text: "Posts start as drafts; color labels" },
    import: { mark: "partial", text: "A CSV with media links, up to 400 rows" },
    // TikTok: help.planable.io/hc/en-us/articles/21715464061980-TikTok-in-Planable (checked 2026-12-29)
    tiktok: { mark: "yes", text: "Direct for Business accounts; inbox or app otherwise" },
    // Instagram: help.planable.io/hc/en-us/articles/21715400745500-Instagram-Reels (checked 2026-12-29)
    instagram: { mark: "yes", text: "Reels direct, or through the mobile app" },
    // YouTube: help.planable.io/hc/en-us/articles/21715266246812-YouTube-Videos-and-Shorts-in-Planable (checked 2026-12-29)
    youtube: { mark: "yes", text: "Videos, and Shorts from a Shorts section" },
    // Facebook: planable.io/facebook (checked 2026-12-29)
    facebook: { mark: "yes", text: "Pages: posts, Stories and Reels" },
    captions: { mark: "yes", text: "Turn sync off to edit each platform" },
    ytTitle: { mark: "yes", text: "Title and description fields" },
    images: { mark: "yes", text: "Carousels on Instagram, Facebook, LinkedIn and X" },
    ready: { mark: "partial", text: "Checks size, length and dimensions; strictest limit wins" },
    status: { mark: "yes", text: "Failed icon; hover for the reason" },
    retry: { mark: "partial", text: "Retries on its own, then fix and reschedule" },
    team: { mark: "yes", text: "Unlimited users on every plan" },
    roles: { mark: "yes", text: "Guest, Writer, Approver, Contributor, Administrator" },
    approvals: { mark: "yes", text: "Required on Pro; multi-level on Enterprise" },
    brandAccess: { mark: "yes", text: "A role in each workspace" },
    // Slack: planable.io/guides/planable-slack-integration, notifications only (checked 2026-12-29)
    slack: { mark: "no", text: "Alerts only, like Approval needed or Publishing error" },
    mcp: { mark: "yes", text: "Create, schedule and approve, on every plan" },
    campaigns: { mark: "yes", text: "AI creates a campaign and a week of drafts" },
  },
};
