import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Sendible (sendible.com), checklist layout. Sendible cells come from Sendible's own help center,
 * changelog, product pages and pricing page (research notes in research/compare/sendible.md, checked 30 Dec 2026).
 * A feature its docs don't show is left out and renders as a cross.
 */
export const sendible: ChecklistComparison = {
  kind: "checklist",
  slug: "sendible-alternative",
  rival: "Sendible",
  meta: {
    title: "Sendible Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Sendible for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 30, 2026",
  hero: {
    lede:
      "Sendible is built for agencies and multi-location brands, with a workspace for each client, unlimited users, client dashboards and reports. Profaily is the video-first scheduler for the people who make short video. One upload goes to TikTok, Reels and Shorts, checked against each platform before you schedule.",
  },
  verdict:
    "If you record a short video about your product most days, upload it once and it lands in the next free slot in your queue. Each platform is checked first, so you know it will post. If the file is too big for Instagram, one tap compresses it. If YouTube refuses it, you get an email with YouTube's reason and retry only YouTube.",
  workflow: {
    title: "One product video, to TikTok, Reels and Shorts",
    lede: "Say you're a founder and you just recorded a demo of your new feature. Here's that job in each tool, based on Sendible's own help center.",
    them: [
      "Connect TikTok, an Instagram Professional account and your YouTube channel to your workspace.",
      "Open Compose, pick the three profiles, and upload the video from your computer, Google Drive or Dropbox.",
      "Use the Smart Posts tabs to change the caption for each network. On the YouTube tab, add a title. A vertical video under 3 minutes goes out as a Short. If a network won't take the media, the Compose Box flags it.",
      "Pick a date and time, an optimal time, or a smart queue.",
      "If a network fails, you get an email. Filter the calendar by Failed, read the error and repost it.",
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
    calendar: { mark: "yes", text: "Monthly, weekly and daily calendar" },
    scheduling: { mark: "yes", text: "A time, an optimal time or a smart queue" },
    queue: { mark: "yes", text: "Smart queues fill the next free slot" },
    drafts: { mark: "yes", text: "Drafts; campaign labels from Premium" },
    import: { mark: "yes", text: "CSV import with videos, one per row" },
    // TikTok: sendible.com/pricing, "Publish videos directly to TikTok Business and Personal Accounts" (checked 2026-12-30)
    tiktok: { mark: "yes", text: "Direct to Business and Personal accounts" },
    // Instagram: support.sendible.com/hc/en-us/articles/360001241483 (checked 2026-12-30)
    instagram: { mark: "yes", text: "Reels direct to Professional accounts" },
    // YouTube: support.sendible.com/hc/en-us/articles/32882825797021-Work-with-videos-in-the-Compose-Box (checked 2026-12-30)
    youtube: { mark: "yes", text: "Shorts and long-form videos" },
    // Facebook: sendible.com/social-media-platforms/facebook-scheduling-tool (checked 2026-12-30)
    facebook: { mark: "yes", text: "Reels and videos to Pages" },
    captions: { mark: "yes", text: "A Smart Posts tab for each network" },
    ytTitle: { mark: "yes", text: "Its own YouTube title field" },
    variables: { mark: "yes", text: "Dynamic fields per profile, Elite and up" },
    images: { mark: "yes", text: "Carousels and mixed media" },
    ready: { mark: "partial", text: "Checks media for each network before scheduling" },
    status: { mark: "yes", text: "Failed status with an error message" },
    email: { mark: "yes", text: "Failed post emails" },
    retry: { mark: "yes", text: "Each network is its own post; repost it from Failed" },
    team: { mark: "yes", text: "Unlimited users on every plan" },
    roles: { mark: "yes", text: "Admin, team member and client" },
    approvals: { mark: "yes", text: "Send for approval from Plus; required from Premium" },
    // Slack: support.sendible.com/hc/en-us/articles/213123803-How-to-add-Slack-as-a-Profile-, posts to a channel (checked 2026-12-30)
    slack: { mark: "no", text: "Posts to a Slack channel; no approving there" },
    brandAccess: { mark: "yes", text: "Per workspace: a client, brand or location" },
  },
};
