import type { ChecklistComparison } from "./types";

/**
 * Profaily vs ContentStudio (contentstudio.io), checklist layout. ContentStudio cells come from ContentStudio's own
 * docs, product pages, blog and pricing page (research notes in research/compare/contentstudio.md, checked 31 Dec 2026).
 * A feature its docs don't show is left out and renders as a cross.
 */
export const contentstudio: ChecklistComparison = {
  kind: "checklist",
  slug: "contentstudio-alternative",
  rival: "ContentStudio",
  meta: {
    title: "ContentStudio Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs ContentStudio for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 31, 2026",
  hero: {
    lede:
      "ContentStudio is a social media workspace for teams and agencies, with multi-level approvals, client review links and AI writing next to scheduling. Profaily is the video-first scheduler for people who post short video. You upload a video once for TikTok, Reels and Shorts, and each platform is checked before you schedule.",
  },
  verdict:
    "If you post a short video about your product most days, set your posting times once and each new video takes the next free slot. A file Instagram would refuse is compressed with one tap. If TikTok turns a video down, you get an email with TikTok's reason, and you retry only TikTok while the rest stay posted.",
  workflow: {
    title: "One product video, to TikTok, Reels and Shorts",
    lede: "Say you run a small software company and you just filmed a short tip for your users. Here's that job in each tool, based on ContentStudio's own help docs.",
    them: [
      "Connect TikTok, Instagram and YouTube under Social Accounts.",
      "Click Compose, choose Social Post, pick the three accounts and upload the video.",
      "Write a caption, change it for any network if you like, then fill in the Instagram, TikTok and YouTube settings, including the YouTube title.",
      "Click Schedule and pick a date and time for each platform.",
      "If an account fails, open the post in the Planner to see the reason, then click Retry for that account.",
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
    calendar: { mark: "yes", text: "Calendar, list and grid views" },
    scheduling: { mark: "yes", text: "Pick a date and time for each platform" },
    queue: { mark: "yes", text: "Weekly queues per account, plus category slots" },
    drafts: { mark: "yes", text: "Drafts, labels and campaigns" },
    import: { mark: "yes", text: "CSV with video links, on Advanced and up" },
    // TikTok: contentstudio.io/social-media-scheduler FAQ, "TikTok videos ... go straight to your account" (checked 2026-12-31)
    tiktok: { mark: "yes", text: "Videos straight to TikTok, or by app notification" },
    // Instagram: contentstudio.io/social-media-scheduler (checked 2026-12-31)
    instagram: { mark: "yes", text: "Reels, to Business and Creator accounts" },
    // YouTube: contentstudio.io/youtube-scheduler (checked 2026-12-31)
    youtube: { mark: "yes", text: "Shorts and long-form videos" },
    // Facebook: contentstudio.io/social-media-scheduler (checked 2026-12-31)
    facebook: { mark: "yes", text: "Reels, posts and Stories" },
    captions: { mark: "yes", text: "Its own caption for each network" },
    ytTitle: { mark: "yes", text: "A YouTube title for each post" },
    images: { mark: "yes", text: "Carousels in each network's own format" },
    ready: { mark: "partial", text: "Flags images that don't fit a network" },
    status: { mark: "yes", text: "Failed or Partially Failed, with the reason" },
    retry: { mark: "yes", text: "Retry button for each failed account" },
    team: { mark: "yes", text: "2 users on Advanced, unlimited on Agency" },
    roles: { mark: "yes", text: "Administrator, Collaborator and Approver" },
    approvals: { mark: "yes", text: "One or many levels, from Advanced" },
    brandAccess: { mark: "yes", text: "Per workspace: a brand, client or project" },
    mcp: { mark: "yes", text: "Claude, ChatGPT and others, on every plan" },
    campaigns: { mark: "partial", text: "Its MCP drafts a month of posts you approve" },
  },
};
