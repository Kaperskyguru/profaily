import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Metricool, checklist layout. Metricool cells come from Metricool's own docs (research notes in
 * research/compare/metricool.md, re-checked 24 Dec 2026). A feature its docs don't show is left out and renders as a cross.
 */
export const metricool: ChecklistComparison = {
  kind: "checklist",
  slug: "metricool-alternative",
  rival: "Metricool",
  meta: {
    title: "Metricool Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Metricool for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 24, 2026",
  hero: {
    lede:
      "Metricool is a broad social tool, strong on analytics and reports across many networks. Profaily is the video-first scheduler, built for short-form video and the teams that make it. Each video goes to TikTok, Reels and Shorts the way each platform wants it.",
  },
  verdict:
    "Your team uploads a video once, and every platform is checked before it's booked. If TikTok or Instagram would refuse the file, one tap fixes it. Captions can carry values that change per platform, and a set of images becomes a sliding video for YouTube in one tap.",
  workflow: {
    title: "One short video, three platforms",
    lede: "Say you're a social media manager posting a client's product video today. Here's how it gets to TikTok, Reels and Shorts in each tool, based on Metricool's own help center.",
    them: [
      "Create the post and edit it per network.",
      "Metricool checks format, size and ratio when you save. Codec and bitrate are left to each network.",
      "Send it to the client for approval on the Advanced plan. They don't need a Metricool account.",
      "If a video fails on bitrate, HDR or HEVC, export it again and post it as a new copy.",
      "If one network fails, duplicate the post and untick the networks that already published.",
    ],
    us: [
      "Upload once. Each platform gets its own tab, or keep the text in sync.",
      "Every platform is checked and marked Ready, or told what to fix.",
      "Too big for Instagram or the wrong frame rate for TikTok? One tap fixes it.",
      "Schedule it, or send it for approval first.",
      "If one platform fails, retry that one. The rest stay posted.",
    ],
  },  cells: {
    calendar: { mark: "yes", text: "Planner calendar" },
    scheduling: { mark: "yes", text: "Pick a time, or add to an Autolist" },
    queue: { mark: "yes", text: "Autolists: weekly time slots, filled in order" },
    drafts: { mark: "yes", text: "Drafts, a Posts Library and tags" },
    import: { mark: "yes", text: "CSV with public Drive or Dropbox links" },
    tiktok: { mark: "yes", text: "Yes" },
    instagram: { mark: "yes", text: "Yes" },
    youtube: { mark: "yes", text: "Yes" },
    // Facebook: help.metricool.com/schedule-and-publish-on-facebook-ycu1b (checked 2026-12-02)
    facebook: { mark: "yes", text: "Posts, Reels and Stories on Pages" },
    captions: { mark: "yes", text: "Edit per network" },
    ytTitle: { mark: "yes", text: "A title field" },
    images: { mark: "yes", text: "Carousels on Instagram and TikTok" },
    ready: { mark: "partial", text: "Format, size and ratio checked on save" },
    status: { mark: "yes", text: "Published, Sent or error, per network" },
    email: { mark: "yes", text: "Email when a post can't publish" },
    retry: { mark: "partial", text: "Duplicate the post, untick networks already posted" },
    team: { mark: "yes", text: "On Advanced and Custom plans" },
    roles: { mark: "yes", text: "Six roles, plus custom roles" },
    approvals: { mark: "yes", text: "On Advanced, with outside reviewers" },
    brandAccess: { mark: "yes", text: "A role for each brand" },
    // Slack: help.metricool.com/send-brand-notifications-to-slack-74zwl, "Slack messages are informational only." (checked 2026-12-26)
    slack: { mark: "no", text: "Slack alerts only; no approving from Slack" },
    mcp: { mark: "yes", text: "Metricool MCP" },
    campaigns: { mark: "partial", text: "Claude drafts a week of posts via MCP" },
  },
};
