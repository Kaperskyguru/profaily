import type { ChecklistComparison } from "./types";

/**
 * Profaily vs Pallyy, checklist layout. Pallyy cells come from Pallyy's own help center, feature pages, docs,
 * changelog and pricing page (research notes in research/compare/pallyy.md, checked 16 and 27 Dec 2026). A feature
 * its docs don't show is left out and renders as a cross.
 */
export const pallyy: ChecklistComparison = {
  kind: "checklist",
  slug: "pallyy-alternative",
  rival: "Pallyy",
  meta: {
    title: "Pallyy Alternative for TikTok, Reels and Shorts | Profaily",
    description:
      "Profaily vs Pallyy for short-form video teams: every feature side by side, from scheduling and captions to pre-post checks, retries, approvals and AI apps.",
  },
  checked: "December 27, 2026",
  hero: {
    lede:
      "Pallyy is a scheduler for brands and agencies. Each client gets its own social set, and clients can approve posts from a shared calendar link. Profaily is the video-first scheduler for video marketing teams: one upload to TikTok, Reels and Shorts, and a one-tap fix when TikTok or Instagram would refuse the file.",
  },
  verdict:
    "For a video team, Profaily pulls the week's batch in from Drive, Dropbox, OneDrive or a CSV file, and each platform is checked before anything is booked. You can also plan a whole campaign from ChatGPT or Claude, and nothing is scheduled until you confirm.",
  workflow: {
    title: "One short video, to TikTok, Reels and Shorts",
    lede: "Say your agency posts a client's product video every week. Here's that one video going to TikTok, Reels and Shorts in each tool, based on Pallyy's own help pages and changelog.",
    them: [
      "Create a post, pick your TikTok, Instagram and YouTube accounts, and add the video.",
      "Tailor each network's version of the caption, and give the Short its own title.",
      "Fix any errors the editor flags. It won't schedule until you do.",
      "Pick a date and time, or the next queue slot.",
      "If a post fails, Pallyy shows the reason, and it retries short network glitches by itself.",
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
    scheduling: { mark: "yes", text: "Pick a time, or a queue slot" },
    queue: { mark: "yes", text: "Posting times for each weekday" },
    drafts: { mark: "yes", text: "Drafts and colored post labels" },
    import: { mark: "partial", text: "Media from your computer, Dropbox, OneDrive or Box" },
    // TikTok: pallyy.com/ai-info (checked 2026-12-16)
    tiktok: { mark: "yes", text: "Auto-published, no phone step" },
    // Instagram: pallyy.com/ai-info, pallyy.com/features/publish (checked 2026-12-16)
    instagram: { mark: "yes", text: "Reels auto-published" },
    // YouTube: pallyy.com/help/youtube-integration (checked 2026-12-16)
    youtube: { mark: "yes", text: "Shorts" },
    // Facebook: pallyy.com/ai-info, pallyy.com/docs/api/post-sets (checked 2026-12-16)
    facebook: { mark: "yes", text: "Pages: Reels, Stories and carousels" },
    captions: { mark: "yes", text: "Tailor each network's version" },
    ytTitle: { mark: "yes", text: "Each Short gets its own title" },
    images: { mark: "yes", text: "Carousels" },
    ready: { mark: "partial", text: "Checks each network's rules when you schedule" },
    status: { mark: "yes", text: "Failed posts show a readable reason" },
    email: { mark: "yes", text: "Email when a post fails" },
    retry: { mark: "partial", text: "Retries network glitches automatically" },
    team: { mark: "yes", text: "On Agency and Scale" },
    roles: { mark: "yes", text: "Editor, Collaborator and Viewer" },
    approvals: { mark: "yes", text: "Clients approve from a shared link" },
    brandAccess: { mark: "yes", text: "Per social set" },
    mcp: { mark: "yes", text: "Pallyy MCP, on every plan" },
  },
};
