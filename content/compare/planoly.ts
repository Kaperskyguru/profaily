import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Planoly, checklist layout. Planoly cells come from Planoly's own help center, AI pages, homepage
 * and pricing page (research notes in research/compare/planoly.md, checked 1 Dec 2026, re-checked 25 Dec 2026).
 * A feature its docs don't show is left out and renders as a cross.
 */
export const planoly: ChecklistComparison = {
  kind: "checklist",
  slug: "planoly-alternative",
  rival: "Planoly",
  meta: {
    title: "Planoly Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Planoly for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 25, 2026",
  hero: {
    lede:
      "Planoly is a social planner for eight networks, with an Instagram grid preview, campaigns and an AI assistant that drafts posts for you. Profaily is the video-first scheduler for video marketing teams: a week of videos comes in at once, and each is checked against TikTok, Reels and Shorts before you schedule.",
  },
  verdict:
    "Profaily is set up for a video team. On the Business plan, an Editor's video waits for a Producer or Admin before it goes out. The week's batch comes in from a CSV file, OneDrive, Drive or Dropbox. When TikTok or Instagram would refuse a file, one tap fixes it, and when a platform fails you see that platform's own reason.",
  workflow: {
    title: "One short video, to TikTok, Reels and Shorts",
    lede: "Say you're a social media manager posting a client's product video today. Here's how it gets to TikTok, Reels and Shorts in each tool, based on Planoly's own help center.",
    them: [
      "Create a post, pick your TikTok, Instagram and YouTube channels, and add the video.",
      "Write the caption, change it on any channel's tab, and give the YouTube video a title.",
      "Pick a date and time. Planoly checks the file against each network's rules and holds the post until it passes.",
      "If the file fails a check, crop it in the editor or trim and upload it again, or switch that channel to a reminder.",
      "If a channel fails to post, Publish now retries only the failed ones.",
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
    calendar: { mark: "yes", text: "Month, week and day views" },
    scheduling: { mark: "yes", text: "Pick a time, or a saved weekly slot" },
    queue: { mark: "partial", text: "Weekly slots you pick from yourself" },
    drafts: { mark: "yes", text: "Drafts, and campaign color labels" },
    import: { mark: "partial", text: "Bulk create from Drive or Dropbox, as drafts" },
    // TikTok: planoly.com/help/getting-started/auto-post-to-tiktok (checked 2026-12-25)
    tiktok: { mark: "yes", text: "Videos and photo carousels auto-posted" },
    // Instagram: planoly.com/help/getting-started/auto-post-to-instagram (checked 2026-12-25)
    instagram: { mark: "yes", text: "Reels auto-posted" },
    // YouTube: planoly.com/help/getting-started/auto-post-to-youtube (checked 2026-12-25)
    youtube: { mark: "yes", text: "Shorts and longer videos" },
    // Facebook: planoly.com/help/getting-started/auto-post-to-facebook (checked 2026-12-25)
    facebook: { mark: "yes", text: "Pages: posts, Reels and Stories" },
    captions: { mark: "yes", text: "Each channel gets its own caption" },
    ytTitle: { mark: "yes", text: "A title on each video" },
    images: { mark: "yes", text: "Carousels on five networks" },
    ready: { mark: "yes", text: "Checks each network's rules and holds the post" },
    fix: { mark: "partial", text: "A crop banner for the wrong shape; other fixes by hand" },
    status: { mark: "partial", text: "Each channel shown as published or failed" },
    email: { mark: "yes", text: "Email and push when an auto-post fails" },
    retry: { mark: "yes", text: "Publish now retries only failed channels" },
    team: { mark: "yes", text: "On Growth and Pro" },
    roles: { mark: "partial", text: "Owner and member only" },
    brandAccess: { mark: "yes", text: "Per workspace" },
    mcp: { mark: "yes", text: "Planoly MCP in Claude and ChatGPT" },
    campaigns: { mark: "yes", text: "AI sets up a campaign and drafts posts to approve" },
  },
};
