import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Repurpose.io, checklist layout. Repurpose.io cells come from Repurpose.io's own docs (research notes in
 * research/compare/repurpose.md, re-checked 1 Dec and 22 Dec 2026, and Jan 2, 2027). A feature its docs don't show is left out and renders as a cross.
 */
export const repurpose: ChecklistComparison = {
  kind: "checklist",
  slug: "repurpose-io-alternative",
  rival: "Repurpose.io",
  meta: {
    title: "Repurpose.io Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Repurpose.io for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries and teams.",
  },
  checked: "January 2, 2027",
  hero: {
    lede:
      "Repurpose.io moves videos along workflows, one per platform. Profaily is the video-first scheduler for video marketing teams. You upload a video once from your phone or computer, write it up for each platform in one place, and schedule all three together.",
  },
  verdict:
    "On the Business plan, the whole video team works in one place. An Editor's video waits for a Producer or Admin before it goes out, and each person reaches only the brands you choose. Every platform is checked and marked Ready before anything is booked. You can also draft, review and schedule from ChatGPT or Claude.",
  workflow: {
    title: "A new video, from your camera roll to three platforms",
    lede: "Say you're a social media manager and today's product video is on your phone. Here's how it gets from the camera roll to TikTok, Reels and Shorts in each tool, based on Repurpose.io's own help center.",
    them: [
      "Put the video in a Drive or Dropbox folder, or post it on TikTok first. There's no upload from your device.",
      "Set up one workflow for each platform, or several at once.",
      "Auto publish into time slots, or schedule each copy for a date and time.",
      "In auto mode, a video over your Shorts length is skipped or trimmed; you can still schedule it by hand.",
      "If a job fails, read the reason and republish it.",
    ],
    us: [
      "Upload the video once, from your device or a cloud folder.",
      "Each platform gets its own tab, or keep the text in sync.",
      "Every platform is checked and marked Ready, or told what to fix.",
      "Schedule all three for the same time, or publish now.",
      "If one platform fails, retry that one. The rest stay posted.",
    ],
  },  cells: {
    calendar: { mark: "yes", text: "Month, week and day" },
    scheduling: { mark: "yes", text: "A set time, or auto publish slots" },
    queue: { mark: "yes", text: "Auto publish time slots" },
    import: { mark: "yes", text: "Google Drive or Dropbox folders as a source" },
    tiktok: { mark: "yes", text: "Yes" },
    instagram: { mark: "yes", text: "Yes" },
    youtube: { mark: "yes", text: "Videos and Shorts" },
    // Facebook: support.repurpose.io/en/article/facebook-connection-faq-troubleshooting-guide-40b3ec (checked 2026-11-21)
    facebook: { mark: "yes", text: "Reels, Stories and images to Pages" },
    captions: { mark: "yes", text: "Edit each scheduled post" },
    ytTitle: { mark: "yes", text: "Edit the title" },
    images: { mark: "yes", text: "Photos and carousels" },
    fix: { mark: "partial", text: "Resizes videos automatically" },
    status: { mark: "yes", text: "The failed job's reason" },
    email: { mark: "yes", text: "Failure emails, off by default" },
    retry: { mark: "yes", text: "Republish" },
  },
};
