import type { ChecklistComparison } from "./types";

/**
 * Profaily vs OpusClip (opus.pro), checklist layout. OpusClip cells come from OpusClip's own help center,
 * product pages and pricing page (research notes in research/compare/opusclip.md, checked 16 Dec 2026, re-checked 30 Dec 2026).
 * A feature its docs don't show is left out and renders as a cross.
 */
export const opusclip: ChecklistComparison = {
  kind: "checklist",
  slug: "opusclip-alternative",
  rival: "OpusClip",
  meta: {
    title: "OpusClip Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs OpusClip for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 30, 2026",
  hero: {
    lede:
      "OpusClip is built to turn long videos into short ones. It finds the moments worth clipping, captions them, and can post or schedule the clips. Profaily is the video-first scheduler for teams whose videos are already made. One upload goes to TikTok, Reels and Shorts, checked against each platform before you schedule.",
  },
  verdict:
    "Say your team finishes a batch of product videos every week. Pull them in from Drive, Dropbox or OneDrive, and each one takes the next free slot in your queue. On the Business plan, an Editor's video waits for a Producer or Admin before it goes out. If YouTube refuses one, you get an email with its reason and retry only YouTube.",
  workflow: {
    title: "One finished product video, to TikTok, Reels and Shorts",
    lede: "Say you run marketing for a small skincare brand, and this week's product video is finished. Here's that job in each tool, based on OpusClip's own help center and product pages.",
    them: [
      "On Pro, open the calendar, pick a date and upload the video, an MP4 under 200MB.",
      "Choose your TikTok, Instagram and YouTube accounts. An uploaded Reel has to run 30 to 90 seconds.",
      "For TikTok, post straight to the feed or send it to the app's inbox to finish there.",
      "Edit the description and hashtags its AI writes for each platform.",
      "Pick a time and schedule it. You can still move or delete it from the calendar.",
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
    calendar: { mark: "yes", text: "Month calendar; drag posts between days and times" },
    scheduling: { mark: "yes", text: "Post now on Starter, or pick a time on Pro" },
    queue: { mark: "partial", text: "Bulk Scheduler spaces clips out, YouTube only" },
    drafts: { mark: "partial", text: "Drafted posts show in the calendar" },
    import: { mark: "partial", text: "Videos from Google Drive or Dropbox, to clip" },
    // TikTok: help.opus.pro/docs/article/how-to-post-to-tiktok (checked 2026-12-16)
    tiktok: { mark: "yes", text: "Straight to the feed, or to the app's inbox" },
    // Instagram: help.opus.pro/docs/article/9432410-social-account-faq (checked 2026-12-16)
    instagram: { mark: "yes", text: "Reels, from Business and Creator accounts" },
    // YouTube: opus.pro/tools/youtube-scheduler (checked 2026-12-16)
    youtube: { mark: "yes", text: "Videos and Shorts" },
    // Facebook: help.opus.pro/docs/article/scheduler-faq-troubleshoot (checked 2026-12-30)
    facebook: { mark: "yes", text: "To a Page, Reels too, on Pro" },
    captions: { mark: "yes", text: "An AI description per platform, which you can edit" },
    ytTitle: { mark: "yes", text: "AI title you can edit, in the iOS app" },
    ready: { mark: "partial", text: "Blocks an Instagram upload outside 30 to 90 seconds" },
    status: { mark: "partial", text: "Calendar shows published, drafted and planned posts" },
    team: { mark: "yes", text: "A team workspace on Pro" },
    roles: { mark: "yes", text: "Team owner and Team member" },
    // Approvals: opus.pro/tools/agency-video-editor, "Can clients approve a clip before it goes live? Yes." (checked 2026-12-30)
    approvals: { mark: "partial", text: "Share a project link for review, then schedule" },
    brandAccess: { mark: "partial", text: "Sub-teams, on Business" },
    // Slack: opus.pro/mcp/inspiration/get-your-best-unposted-clip-in-slack-every-morning, your own agent plus a Slack MCP (checked 2026-12-26)
    slack: { mark: "no", text: "Only through your own AI agent and a Slack MCP" },
    mcp: { mark: "yes", text: "Claude, ChatGPT and others, on Pro" },
    campaigns: { mark: "partial", text: "Claude lines up a batch; you confirm it once" },
  },
};
