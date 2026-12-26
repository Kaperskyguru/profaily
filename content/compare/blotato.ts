import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Blotato (blotato.com), checklist layout. Blotato cells come from Blotato's own help center,
 * product pages and pricing page (research notes in research/compare/blotato.md, checked 10 Dec 2026, re-checked 26 Dec 2026).
 * A feature its docs don't show is left out.
 */
export const blotato: ChecklistComparison = {
  kind: "checklist",
  slug: "blotato-alternative",
  rival: "Blotato",
  meta: {
    title: "Blotato Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Blotato for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 26, 2026",
  hero: {
    lede:
      "Blotato is built for AI agents. Claude, ChatGPT or n8n can make posts and schedule them across 13 networks, and it handles Instagram and Facebook comments and DMs too. Profaily is the video-first scheduler for video marketing teams: one video to TikTok, Reels and Shorts, checked against each platform before you schedule.",
  },
  verdict:
    "On the Business plan, your team works in Profaily together, with Viewer, Editor, Producer and Admin roles. An Editor's video waits for a Producer or Admin before it goes out, and each person reaches only the brands you choose. If a platform fails, you get an email with that platform's own reason.",
  workflow: {
    title: "One short video, to TikTok, Reels and Shorts",
    lede: "Say you're a founder posting a product demo this week. Here's how it gets to TikTok, Reels and Shorts in each tool, based on Blotato's own help center.",
    them: [
      "Open a draft in the Post editor and upload the video.",
      "Write the caption. Accounts on one draft share it, so ask Chat to rewrite it for a platform.",
      "Add the YouTube title and change its privacy from the default, Unlisted.",
      "Schedule: pick the accounts, then post now, at a time or in the next free slot.",
      "Check the Failed list for any errors, and retry from there.",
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
    calendar: { mark: "yes", text: "Week view of scheduled posts" },
    scheduling: { mark: "yes", text: "Now, a set time or the next free slot" },
    queue: { mark: "yes", text: "Weekly slots; a post takes the next free one" },
    drafts: { mark: "partial", text: "Drafts in the Post editor" },
    // TikTok: help.blotato.com/platforms/tiktok/supported-posts-and-media (checked 2026-12-26)
    tiktok: { mark: "yes", text: "Videos and photo slideshows" },
    // Instagram: help.blotato.com/blog/post-videos-tiktok-reels-shorts-one-workflow (checked 2026-12-26)
    instagram: { mark: "yes", text: "Videos post as Reels" },
    // YouTube: help.blotato.com/platforms/youtube/faqs (checked 2026-12-26)
    youtube: { mark: "yes", text: "Videos; YouTube decides which are Shorts" },
    // Facebook: help.blotato.com/start/posts (checked 2026-12-26)
    facebook: { mark: "yes", text: "To a Page you pick" },
    captions: { mark: "partial", text: "One caption per draft; per platform through the API" },
    ytTitle: { mark: "yes", text: "A required title field" },
    images: { mark: "yes", text: "Instagram carousels and TikTok slideshows" },
    ytImages: { mark: "partial", text: "Slideshow templates turn images into a video" },
    fix: { mark: "partial", text: "Converts some short videos, but not TikTok's or YouTube's" },
    status: { mark: "yes", text: "Scheduled, Published or Failed, with each error" },
    retry: { mark: "yes", text: "Each platform is its own post; retry it from Failed" },
    // Slack: blotato.com/slack, publishes text and images into Slack (checked 2026-12-26)
    slack: { mark: "no", text: "Publishes text and images into Slack" },
    mcp: { mark: "yes", text: "Claude, ChatGPT and others can schedule posts" },
    campaigns: { mark: "partial", text: "Claude fills a week of slots via MCP" },
  },
};
