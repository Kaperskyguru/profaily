import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Hootsuite, checklist layout. Hootsuite facts were checked on help.hootsuite.com and
 * hootsuite.com/plans on 20 Nov 2026 and re-checked on 25 Nov, 17 Dec and 29 Dec 2026 (Social OS / Perch, calendar, recommended times, drafts,
 * Bulk Composer, TikTok, Instagram, YouTube, video requirements, post failures, approvals, permissions, MCP).
 * Rows Hootsuite's docs don't cover stay empty and render as a cross.
 */
export const hootsuite: ChecklistComparison = {
  kind: "checklist",
  slug: "hootsuite-alternative",
  rival: "Hootsuite",
  meta: {
    title: "Hootsuite Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Hootsuite for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 29, 2026",
  hero: {
    lede:
      "Hootsuite is built for running many networks from one place, with an inbox, listening and ads beside the calendar. Profaily is the video-first scheduler, built for the teams that make short video. One upload goes to TikTok, Reels and Shorts, checked against each platform before you schedule.",
  },
  verdict:
    "For a team whose week is short video, captions can carry values that change per platform, and a set of images becomes a sliding video for YouTube. A file TikTok or Instagram would refuse is fixed with one tap, and if one platform fails you retry just that one.",
  workflow: {
    title: "One short video, to TikTok, Reels and Shorts",
    lede: "Here's one video going to TikTok, Reels and Shorts in each tool, based on Hootsuite's own help center.",
    them: [
      "Create a post for TikTok and Instagram, then customize each network's tab.",
      "TikTok's limits apply: 23 to 60 fps, 3 seconds to 10 minutes.",
      "For YouTube, open the separate YouTube video form, upload the file there too and add a title.",
      "If a post fails, you get an email. Find it in the calendar, edit it, then reschedule or publish.",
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
    calendar: { mark: "yes", text: "List, week and month views; reschedule from it" },
    scheduling: { mark: "yes", text: "Pick a time, or a recommended time" },
    queue: { mark: "partial", text: "Recommended times shown as slots in the calendar" },
    drafts: { mark: "yes", text: "Unlimited drafts, plus tags on higher plans" },
    import: { mark: "yes", text: "Bulk Composer: a CSV of up to 350 posts, media added per post" },
    tiktok: { mark: "yes", text: "Direct, or a mobile notification" },
    instagram: { mark: "yes", text: "Direct for Business profiles, or a mobile notification" },
    youtube: { mark: "yes", text: "Shorts and longer videos, from a separate YouTube video form" },
    // Facebook: help.hootsuite.com/s/article/create-fb (checked 2026-12-17)
    facebook: { mark: "yes", text: "Posts, stories and reels" },
    captions: { mark: "yes", text: "A tab per network to customize" },
    ytTitle: { mark: "yes", text: "A title field" },
    images: { mark: "yes", text: "Up to 10 images in an Instagram post" },
    ready: { mark: "partial", text: "Composer flags media that breaks a network's rules" },
    fix: { mark: "partial", text: "Adjusts file size, dimensions and bit rate for you" },
    status: { mark: "yes", text: "Failed posts marked in the calendar, with the error" },
    email: { mark: "yes", text: "Email when a scheduled post fails" },
    retry: { mark: "partial", text: "Edit the failed post, then reschedule or publish" },
    team: { mark: "yes", text: "Extra seats from the Standard plan up" },
    roles: { mark: "yes", text: "Organization, team and social account permissions" },
    approvals: { mark: "yes", text: "On Advanced and Enterprise plans" },
    brandAccess: { mark: "yes", text: "Per social account" },
    // Slack: help.hootsuite.com/s/article/slack, shares posts into Slack, one way (checked 2026-12-26)
    slack: { mark: "no", text: "Shares posts into Slack to discuss" },
    mcp: { mark: "partial", text: "Perch MCP saves drafts to publish in Hootsuite" },
    campaigns: { mark: "partial", text: "Perch MCP drafts one post per instruction" },
  },
};
