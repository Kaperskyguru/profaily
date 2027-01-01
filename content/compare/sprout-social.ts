import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Sprout Social (sproutsocial.com), checklist layout. Sprout Social cells come from Sprout's own help
 * center, product pages and pricing page (research notes in research/compare/sprout-social.md, checked Jan 1, 2027).
 * A feature its docs don't show is left out and renders as a cross.
 */
export const sproutSocial: ChecklistComparison = {
  kind: "checklist",
  slug: "sprout-social-alternative",
  rival: "Sprout Social",
  meta: {
    title: "Sprout Social Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Sprout Social for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "January 1, 2027",
  hero: {
    lede:
      "Sprout Social is a full suite for brands and agencies, with a shared inbox, listening, reporting and multi-step approvals next to publishing. Profaily is built for one job: getting your short videos onto TikTok, Reels and Shorts. You upload once, and each platform is checked before anything is scheduled.",
  },
  verdict:
    "If you film a short video about your product most weeks, Profaily keeps the posting part small. Set your posting times once and each new video takes the next free slot. If Instagram would refuse the file, one tap compresses it. You can also draft, review and schedule your videos from ChatGPT or Claude.",
  workflow: {
    title: "One product video, to TikTok, Reels and Shorts",
    lede: "Say you're a founder and you just filmed a short demo of a new feature in your app. Here's how it gets to TikTok, Reels and Shorts in each tool, based on Sprout Social's own help center.",
    them: [
      "Open Compose, pick your TikTok, Instagram and YouTube profiles, and add the video from your computer, Dropbox or Google Drive.",
      "Turn on Customize post per network to write each caption and crop the media for each one.",
      "Fill in the YouTube title and TikTok's comment, duet and stitch settings.",
      "Schedule it for a time, or add it to the Sprout Queue.",
      "If a network refuses it, the post goes to Failed Posts with the error. Fix it and resend.",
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
    calendar: { mark: "yes", text: "List, week and month views, drag to reschedule" },
    scheduling: { mark: "yes", text: "Pick a time, or add it to the Sprout Queue" },
    queue: { mark: "yes", text: "Sprout Queue, with set times or ViralPost" },
    drafts: { mark: "yes", text: "Drafts and tags" },
    // TikTok: support.sproutsocial.com/hc/en-us/articles/6136413015309 (checked 2027-01-01)
    tiktok: { mark: "yes", text: "Direct for Business accounts, or app reminders" },
    // Instagram: support.sproutsocial.com/hc/en-us/articles/4423001236365 (checked 2027-01-01)
    instagram: { mark: "yes", text: "Reels to Business profiles, Trial Reels too" },
    // YouTube: support.sproutsocial.com/hc/en-us/articles/360024633771 (checked 2027-01-01)
    youtube: { mark: "yes", text: "Videos and Shorts" },
    // Facebook: support.sproutsocial.com/hc/en-us/articles/8488491930893 (checked 2027-01-01)
    facebook: { mark: "yes", text: "Reels and videos to Pages" },
    captions: { mark: "yes", text: "Customize post per network" },
    ytTitle: { mark: "yes", text: "A required title field" },
    variables: { mark: "partial", text: "One value per profile, on Advanced" },
    images: { mark: "yes", text: "Carousels, and TikTok photo posts" },
    ready: { mark: "partial", text: "Some format warnings in Compose" },
    status: { mark: "yes", text: "Failed Posts, with the network's error" },
    email: { mark: "yes", text: "Email to the post's author" },
    retry: { mark: "partial", text: "Fix and resend the failed post" },
    team: { mark: "yes", text: "Seats on every plan; teamwork from Standard" },
    roles: { mark: "yes", text: "Full Publishing, Needs Approval and more" },
    approvals: { mark: "yes", text: "Multi-step workflows, from Professional" },
    brandAccess: { mark: "yes", text: "Per group and profile" },
  },
};
