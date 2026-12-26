import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Plann (plannthat.com), checklist layout. Plann cells come from Plann's own help center, product
 * pages, news posts and pricing page (research notes in research/compare/plann.md, checked 9 Dec 2026, re-checked 26 Dec 2026).
 * A feature its docs don't show is left out.
 */
export const plann: ChecklistComparison = {
  kind: "checklist",
  slug: "plann-alternative",
  rival: "Plann",
  meta: {
    title: "Plann Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Plann for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 26, 2026",
  hero: {
    lede:
      "Plann is a visual planner, now part of Linktree. It's strong on Instagram, with a grid preview and strategy templates, and its AI suggests post ideas and captions. Profaily is the video-first scheduler for video marketing teams. Set weekly slots once, and each new video takes the next free one, checked against TikTok, Reels and Shorts first.",
  },
  verdict:
    "Before anything goes, every platform is checked, and a file TikTok or Instagram would refuse is fixed with one tap. If a platform fails, you get an email with that platform's own reason. You can also plan a whole campaign from ChatGPT or Claude, and nothing is scheduled until you confirm.",
  workflow: {
    title: "One short video, to TikTok, Reels and Shorts",
    lede: "Say you run a small business and post a product video yourself. Here's how it gets to TikTok, Reels and Shorts in each tool, based on Plann's own help center.",
    them: [
      "Upload the video in one platform's create tab and add a cover image.",
      "Cross-post: tick TikTok and YouTube Shorts, then change each platform's caption if you want.",
      "Give the Short a title, and set privacy and TikTok's comment, duet and stitch options.",
      "Post now or pick a time, with Auto Post on.",
      "If Instagram won't post it, Plann tries again. If it still fails, try Post Now a few minutes later or post it yourself.",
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
    calendar: { mark: "yes", text: "Month calendar with drag and drop" },
    scheduling: { mark: "yes", text: "Post now, a best time or your own time" },
    drafts: { mark: "partial", text: "Drafts; labels come from strategy themes" },
    import: { mark: "partial", text: "Bulk media from Dropbox or Google Drive" },
    // TikTok: help.plannthat.com/en/articles/10023445-how-to-create-schedule-your-tiktok-posts (checked 2026-12-26)
    tiktok: { mark: "yes", text: "Videos and photo carousels auto-posted" },
    // Instagram: help.plannthat.com/en/articles/10022858-how-to-schedule-instagram-reels (checked 2026-12-26)
    instagram: { mark: "yes", text: "Reels auto-posted" },
    // YouTube: help.plannthat.com/en/articles/10023442-how-to-create-schedule-your-youtube-shorts (checked 2026-12-26)
    youtube: { mark: "partial", text: "Shorts only, under 60 seconds" },
    // Facebook: help.plannthat.com/en/articles/10023444-how-to-create-schedule-your-facebook-posts, /10029622-auto-post-restrictions-for-facebook (checked 2026-12-26)
    facebook: { mark: "yes", text: "Videos auto-posted to a Page, up to 45 minutes" },
    captions: { mark: "yes", text: "Its own caption per platform when cross-posting" },
    ytTitle: { mark: "yes", text: "A title on each Short" },
    images: { mark: "yes", text: "Carousels on Instagram and TikTok" },
    // fix: no cell. Plann resizes photos on upload; nothing on fixing a refused video file (reviewer round 1, 2026-12-26)
    status: { mark: "partial", text: "Flags a post that failed to publish" },
    retry: { mark: "partial", text: "Retries for you, then Post Now by hand" },
    team: { mark: "yes", text: "On Build and Grow" },
    roles: { mark: "yes", text: "Owner, Admin, Editor and Viewer" },
    approvals: { mark: "partial", text: "Approve a post in its team chat" },
    brandAccess: { mark: "yes", text: "Per social account" },
  },
};
