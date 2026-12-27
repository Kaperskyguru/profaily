import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Later, checklist layout. Later facts were checked on help.later.com on 19-20 Nov 2026, re-checked on 25 Nov, 10 Dec and 27 Dec 2026 (help.later.com/en/articles)
 * (multi-profile scheduling, Quick Schedule, Media Library uploads, Auto Publish, Reels, YouTube Shorts,
 * failed posts, team approvals and Access Groups). Rows Later's docs don't cover stay empty ("Not stated").
 */
export const later: ChecklistComparison = {
  kind: "checklist",
  slug: "later-alternative",
  rival: "Later",
  meta: {
    title: "Later Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Later for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 27, 2026",
  hero: {
    lede:
      "Later plans your feed on a visual calendar across many networks. Profaily is the video-first scheduler for video marketing teams: one video to TikTok, Reels and Shorts, checked against each platform before you schedule.",
  },
  verdict:
    "A file TikTok or Instagram would refuse is fixed with one tap. You watch each platform's status live, and if one fails you retry just that one. Your team can also plan a whole campaign from ChatGPT or Claude, and nothing is scheduled until you confirm.",
  workflow: {
    title: "A short video, posted from your phone",
    lede: "Say you're a social media manager posting a client's product video from your phone. Here's that one video going to TikTok, Reels and Shorts in each tool, based on Later's own help center.",
    them: [
      "Pick the profiles, write the caption, then Customize each post.",
      "In Later's Android app, Shorts can't be scheduled; use desktop or iOS.",
      "For Instagram and TikTok, choose Auto Publish or a notification.",
      "For a notification post, open Instagram or TikTok at the set time and finish it there.",
    ],
    us: [
      "Upload the video once, on your phone or computer.",
      "Each platform gets its own tab, or keep the text in sync.",
      "Every platform is checked and marked Ready, or told what to fix.",
      "Too big for Instagram or the wrong frame rate for TikTok? One tap fixes it.",
      "If one platform fails, retry that one. The rest stay posted.",
    ],
  },  cells: {
    calendar: { mark: "yes", text: "Visual calendar, drag and drop" },
    scheduling: { mark: "yes", text: "Pick a time, or a Quick Schedule slot" },
    queue: { mark: "partial", text: "Quick Schedule slots, not for Shorts or multi-profile posts" },
    drafts: { mark: "yes", text: "Drafts and post tags" },
    import: { mark: "partial", text: "Bulk upload from your device, Dropbox or Canva" },
    tiktok: { mark: "yes", text: "Auto Publish or a notification" },
    instagram: { mark: "yes", text: "Auto Publish or a notification" },
    youtube: { mark: "partial", text: "Shorts only, from desktop or iOS" },
    // Facebook: help.later.com/hc/en-us/articles/11605658940183 (checked 2026-11-20)
    facebook: { mark: "yes", text: "Reels to Pages, on paid plans" },
    captions: { mark: "yes", text: "Customize each post" },
    ytTitle: { mark: "yes", text: "A title field" },
    images: { mark: "yes", text: "Multi-Photo carousels, on paid plans" },
    ready: { mark: "partial", text: "On the web, greys out profiles that can't take the media" },
    email: { mark: "yes", text: "An email when a scheduled post fails" },
    team: { mark: "yes", text: "On Growth and up" },
    roles: { mark: "yes", text: "Account Owner, Reviewer, Member and Member (Restricted)" },
    approvals: { mark: "yes", text: "On desktop: Publish Without Approval off, or Member (Restricted)" },
    brandAccess: { mark: "yes", text: "Access Groups" },
  },
};
