import type { ChecklistComparison } from "./types";

/**
 * Profaily vs ShortSync (shortsync.app), checklist layout. ShortSync cells come from ShortSync's own docs, feature
 * pages, changelog and pricing page (research notes in research/compare/shortsync.md, checked 28 Dec 2026). A
 * feature its pages don't show is left out and renders as a cross.
 */
export const shortsync: ChecklistComparison = {
  kind: "checklist",
  slug: "shortsync-alternative",
  rival: "ShortSync",
  meta: {
    title: "ShortSync Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs ShortSync for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 28, 2026",
  hero: {
    lede:
      "ShortSync is a scheduler for creators and small teams that posts short videos to a long list of platforms, with a queue, failure alerts and an MCP server on every plan. Profaily is the video-first scheduler for social media managers and video teams: each video is checked against TikTok, Reels and Shorts before it's booked, and a teammate's video waits for approval.",
  },
  verdict:
    "Say your agency posts client videos every week. In Profaily, every platform is marked Ready before you schedule, or told what to fix, and a file Instagram or TikTok would refuse is fixed with one tap. On the Business plan, an Editor's video waits for a Producer or Admin, so nothing reaches a client's channels before someone on your team signs off.",
  workflow: {
    title: "One finished client video, to TikTok, Reels and Shorts",
    lede: "Say you're a social media manager at an agency, posting this week's finished product video for a client, a Texas coffee roaster. Here's that one video going to TikTok, Reels and Shorts in each tool, based on ShortSync's own docs.",
    them: [
      "Upload the vertical video, or pick it from Google Drive, Dropbox, Box or Canva. It's converted for each platform in the background.",
      "Choose TikTok, Instagram and YouTube from your connected platforms.",
      "Write one caption or change it for each platform, and give the Short its own title.",
      "Set each platform's options: TikTok privacy, Reel or Story, YouTube playlist.",
      "Schedule it for a time or the next saved slot, then follow its status in the video library.",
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
    calendar: { mark: "yes", text: "Calendar; open any day to add or move" },
    scheduling: { mark: "yes", text: "A set time or the next saved slot" },
    queue: { mark: "yes", text: "Saved posting times; posts take the next free one" },
    drafts: { mark: "partial", text: "Drafts with previews; videos kept in folders" },
    import: { mark: "yes", text: "Bulk or CSV upload; Drive, Dropbox, OneDrive, Box, Canva" },
    // TikTok: shortsync.app/docs/platforms/tiktok (checked 2026-12-28)
    tiktok: { mark: "yes", text: "Published straight to TikTok" },
    // Instagram: shortsync.app/docs/platforms/instagram-reels (checked 2026-12-28)
    instagram: { mark: "yes", text: "Reels, Stories and Trial Reels" },
    // YouTube: shortsync.app/docs/platforms/youtube-shorts (checked 2026-12-28)
    youtube: { mark: "yes", text: "Shorts and long videos, with playlists and thumbnails" },
    // Facebook: shortsync.app/docs (Facebook Reels), /docs/features/image-and-text-posts (checked 2026-12-28)
    facebook: { mark: "yes", text: "Reels, images and carousels" },
    captions: { mark: "yes", text: "Its own caption for each platform" },
    ytTitle: { mark: "yes", text: "Its own title, up to 100 characters" },
    images: { mark: "yes", text: "Images and carousels on most platforms" },
    ready: { mark: "partial", text: "Checks caption limits per platform before posting" },
    fix: { mark: "partial", text: "Converts each video for each platform automatically" },
    status: { mark: "yes", text: "Status in the library, with the platform's error" },
    email: { mark: "yes", text: "Email with details when a post fails" },
    retry: { mark: "yes", text: "Retry a failed post from the library" },
    team: { mark: "yes", text: "On the Team plan" },
    roles: { mark: "yes", text: "Owner, admin and member, plus client logins" },
    approvals: { mark: "no", text: "Client approval links; posts don't wait for them" },
    brandAccess: { mark: "yes", text: "Invite each person to the workspaces they need" },
    // Slack: shortsync.app/integrations/slack, alerts only (checked 2026-12-28)
    slack: { mark: "no", text: "Alerts in Slack; you act in ShortSync" },
    mcp: { mark: "yes", text: "Drafts, uploads and scheduling, on every plan" },
    campaigns: { mark: "partial", text: "An AI app schedules a batch you approve" },
  },
};
