import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Agorapulse (agorapulse.com), checklist layout. Agorapulse cells come from Agorapulse's own help center,
 * product pages and pricing page (research notes in research/compare/agorapulse.md, checked Jan 2, 2027).
 * A feature its docs don't show is left out and renders as a cross.
 */
export const agorapulse: ChecklistComparison = {
  kind: "checklist",
  slug: "agorapulse-alternative",
  rival: "Agorapulse",
  meta: {
    title: "Agorapulse Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Agorapulse for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "January 2, 2027",
  hero: {
    lede:
      "Agorapulse is an all-in-one social suite for teams, strong on its shared inbox, approvals and reports. Profaily is built for founders and video teams who post short video: one upload goes to TikTok, Reels and Shorts, and each platform is checked before you schedule.",
  },
  verdict:
    "If you post short videos about your product every week, Profaily keeps that job small. Each video is checked for TikTok, Instagram and YouTube before it's scheduled, and one tap fixes a file a platform would refuse. If one platform fails, you retry just that one. Your team can also approve and schedule videos right in Slack.",
  workflow: {
    title: "One product video, to TikTok, Reels and Shorts",
    lede: "Say you're a founder and you just filmed a short walkthrough of a new feature. Here's how it gets to TikTok, Reels and Shorts in each tool, based on Agorapulse's own help center.",
    them: [
      "In the Composer, pick your TikTok, Instagram and YouTube profiles, write the post and add the video.",
      "Click Customize post on a profile's preview to change its caption.",
      "Fill in the YouTube title and privacy, and TikTok's comment, duet and stitch settings.",
      "Schedule it for a time, or add it to each profile's queue on Advanced.",
      "If it fails, it turns red in the calendar and you get an email. Open it to see the error, then Retry Now for temporary errors, or duplicate it and fix it.",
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
    calendar: { mark: "yes", text: "Month, week and list views" },
    scheduling: { mark: "partial", text: "Pick a time; next slot on Advanced" },
    queue: { mark: "partial", text: "Timeslot queues per profile, on Advanced" },
    drafts: { mark: "partial", text: "Drafts; labels on Advanced" },
    import: { mark: "partial", text: "CSV with video links, on Advanced" },
    // TikTok: agorapulse.com/tiktok-integration (checked 2027-01-02)
    tiktok: { mark: "yes", text: "Auto-publish, scheduled ahead" },
    // Instagram: support.agorapulse.com/en/articles/16020547 (checked 2027-01-02)
    instagram: { mark: "yes", text: "Reels, with music from Meta's library" },
    // YouTube: support.agorapulse.com/en/articles/10520821 (checked 2027-01-02)
    youtube: { mark: "yes", text: "Videos and Shorts" },
    // Facebook: support.agorapulse.com/en/articles/10520824 (checked 2027-01-02)
    facebook: { mark: "yes", text: "Posts, Reels and Stories to Pages" },
    captions: { mark: "yes", text: "Customize post per profile" },
    ytTitle: { mark: "yes", text: "A required title field" },
    variables: { mark: "partial", text: "Custom fields per profile, on Advanced" },
    images: { mark: "yes", text: "Carousels and TikTok slideshows" },
    ready: { mark: "partial", text: "An Instagram aspect-ratio warning" },
    status: { mark: "yes", text: "Failed posts in red, with the error" },
    email: { mark: "yes", text: "Email to the post's creator" },
    retry: { mark: "partial", text: "Retry Now for temporary errors" },
    team: { mark: "yes", text: "Priced per user on every plan" },
    roles: { mark: "yes", text: "Admin, Editor, Moderator and Guest" },
    approvals: { mark: "yes", text: "One-step from Professional, multi-step on Custom" },
    brandAccess: { mark: "yes", text: "Roles set per social profile" },
    mcp: { mark: "yes", text: "Drafts and scheduling, after you confirm" },
    campaigns: { mark: "partial", text: "Archie turns one source into many posts" },
  },
};
