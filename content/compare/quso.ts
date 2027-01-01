import type { ChecklistComparison } from "./types";

/**
 * Profaily vs quso.ai (formerly vidyo.ai), checklist layout. quso.ai cells come from quso.ai's own help center,
 * product pages and pricing page (research notes in research/compare/quso.md, checked 17 Dec 2026, re-checked 31 Dec 2026).
 * A feature its docs don't show is left out and renders as a cross.
 */
export const quso: ChecklistComparison = {
  kind: "checklist",
  slug: "quso-ai-alternative",
  rival: "quso.ai",
  meta: {
    title: "quso.ai Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs quso.ai for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 31, 2026",
  hero: {
    lede:
      "quso.ai cuts long videos into short clips with AI and captions them. It can schedule those clips, or your own videos, to a long list of networks. Profaily is the video-first scheduler, built around getting a finished video out. Upload it once for TikTok, Reels and Shorts, and see what each platform needs fixed before you schedule.",
  },
  verdict:
    "Say you manage social media for three local gyms, and each one sends you finished class videos. On the Business plan, every gym gets its own brand, and you choose who on your team can reach it. Each video goes into that gym's queue and takes the next free slot. If TikTok refuses one, you get an email with the reason, and you retry just TikTok.",
  workflow: {
    title: "One finished class video, to TikTok, Reels and Shorts",
    lede: "You're the social media manager for a local gym, and this week's class video is edited and ready. Here's that job in each tool, based on quso.ai's own help center.",
    them: [
      "On the Essential or Growth plan, open the Planner and create a new post.",
      "Add your own video, or a clip you made in quso.ai.",
      "Choose your TikTok, Instagram and YouTube accounts, then write a caption for each and a title for YouTube. quso.ai checks each network's limits before you post.",
      "Pick the date and time, and schedule it.",
      "Follow it on the weekly calendar. You can change the caption, video or time until it goes out.",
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
    calendar: { mark: "yes", text: "Weekly calendar of scheduled and published posts" },
    scheduling: { mark: "yes", text: "Pick a date and time, on Essential and Growth" },
    queue: { mark: "partial", text: "Auto-fill makes posts for a week's empty slots" },
    drafts: { mark: "partial", text: "Save a video edit as a draft, on paid plans" },
    import: { mark: "partial", text: "From Drive, Box or a Dropbox link; bulk on a custom plan" },
    // TikTok: quso.ai/help/subscription-plans and quso.ai/help/general-faq (checked 2026-12-31)
    tiktok: { mark: "yes", text: "Straight to TikTok; your own videos from Essential up" },
    // Instagram: quso.ai/help/connect-instagram-account (checked 2026-12-31)
    instagram: { mark: "yes", text: "Reels, from Business and Creator accounts" },
    // YouTube: quso.ai/help/publish-external-content (checked 2026-12-31)
    youtube: { mark: "yes", text: "Videos and Shorts" },
    // Facebook: quso.ai/help/publish-to-socials-troubleshooting/facebook-instagram-troubleshooting (checked 2026-12-31)
    facebook: { mark: "yes", text: "To a Facebook Page" },
    captions: { mark: "yes", text: "Write a caption for each account" },
    ytTitle: { mark: "yes", text: "A YouTube title for each post" },
    images: { mark: "yes", text: "Instagram carousels of up to 10 images" },
    ready: { mark: "partial", text: "Checks each network's limits before you post" },
    status: { mark: "partial", text: "Calendar shows scheduled, published and failed posts" },
    team: { mark: "yes", text: "Extra members as a paid add-on" },
    roles: { mark: "yes", text: "Owner and Member" },
    approvals: { mark: "yes", text: "By email link, once you add a paid team seat" },
    mcp: { mark: "yes", text: "Claude, ChatGPT and others" },
    campaigns: { mark: "partial", text: "An AI app books a run of clips you approve" },
  },
};
