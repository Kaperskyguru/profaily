#### Submagic facts (submagic.co, care.submagic.co, docs.submagic.co, checked December 27, 2026)
- Built for: an AI short-video editor (captions, Magic Clips from long videos, B-roll), now with direct publishing. Homepage: "Turn your raw videos into viral shorts ... and publish them for you." (submagic.co, no date shown)
- Publishes and schedules: open the exported video, the Publish tab, Connect Platforms, toggle platforms, then Publish or schedule for later. Networks: Instagram, X, YouTube, Facebook, TikTok, LinkedIn. Posts are listed on a Publishing page. (care.submagic.co/en/article/how-to-publish-your-videos-using-submagic-1gh1328/, updated 09/05/2026)
- "Scheduling posts for a future date and time requires a Pro or Business plan." Free gets one Publish Now post. (submagic.co/social-media-scheduler; submagic.co/free-social-media-scheduler)
- API publish: `scheduledFor` ISO time, project must be exported first; per-platform fields; TikTok content max 2200; YouTube `title` required (max 100), description, tags; Instagram format reel or story; `publishStatus` published, scheduled, processing or failed, with an `error` message when a post failed. (docs.submagic.co/api-reference/publish-project.md)
- Captions per platform: AI pre-fills titles, descriptions, tags, captions and first comments per channel; you can edit them. (submagic.co/social-media-scheduler)
- Instagram: "Choose Reel or Story". (submagic.co/instagram-post-scheduler)
- YouTube: Shorts ("YouTube Shorts" in the scheduler FAQ). No long-form publishing found.
- Facebook: help doc, API and MCP list Facebook; submagic.co/facebook-post-scheduler says "When Facebook ships, Submagic will publish at the time you set." Conflicting; Reels only. Marked partial.
- Google Drive: "Drop raw video into a folder, and Submagic will auto-edit it." Also Zapier, Make, n8n. No Dropbox, OneDrive or CSV. (submagic.co/integrations)
- Team: create a workspace from the team tab and share projects, subscription and templates. (care.submagic.co team workspace article, updated 22/02/2025)
- MCP: `publish_project` posts "now or at a time you choose"; works with Claude and ChatGPT as a custom connector. (docs.submagic.co/mcp-server.md; submagic.co/features/ai-assistants)
- Not found on Submagic's pages (searched): calendar view, queue slots, drafts or labels, caption variables, images or carousels, images to a YouTube video, a pre-schedule media check, compress or convert fix, failure email, retry, roles, approvals, per-brand access, Slack, AI campaign planning.

## Prices (submagic.co/pricing, checked December 27, 2026; USD, no regional prices seen)
- Starter: $19 monthly ($12 a month yearly), 15 captioned videos, no publishing listed.
- Pro: $39 monthly ($23 yearly), 40 videos, "Publish & analytics for social", Brand Kit. Accounts per platform not stated.
- Business: $69 monthly ($41 yearly), 100 videos, "3 social accounts per platform", "Tailored for your team".
- "All prices are per member." (care.submagic.co how-much-does-it-cost article, updated 15/11/2026)
- Posts: paid plans get "unlimited posts" (submagic.co/free-social-media-scheduler).
- Free plan with watermark, "No credit card required"; no trial length. Approvals not stated.
- Columns: solo = Pro (cheapest plan that publishes); team = Business (the plan sold for teams).

## Do NOT say
- Submagic can't post or only exports (it publishes and schedules to six networks).
- Facebook posts other than Reels.
- Starter publishes, or free users can schedule.
- Long YouTube videos.
- Dropbox, OneDrive or CSV import.
- The plan price covers a whole team (it is per member).
- A fixed trial length.

## Reviewer round 1 (December 27, 2026)
- Facebook text: the help article lists Facebook but names no Reels or Page; submagic.co/facebook-post-scheduler: "When Facebook ships, Submagic will publish at the time you set." Text now "Listed in its help docs, not yet live". Mark kept partial; Solomon may prefer a cross.
- YouTube title: "titles, descriptions, tags, captions, and first comments vary by platform" (submagic.co/social-media-scheduler); API `title` required.
- Solo people "Just you": "Business adds team collaboration" (submagic.co/free-social-media-scheduler). Basis "per member": care.submagic.co how-much-does-it-cost article.
- Free plan credits: the cost article says 15 once, the free-trial article says 15 a month. Not on the page.

## Reviewer round 2 (December 27, 2026)
- Facebook: changelog June 8, 2026 "Publish to TikTok, Instagram, YouTube, LinkedIn, X, and Facebook in 2 clicks" (submagic.canny.io/changelog); facebook-post-scheduler "Facebook Reels are the supported format"; the "When Facebook ships" lines look like leftover copy. Text now "Reels only" (partial).
- Team: "Business adds team collaboration" (submagic.co/free-social-media-scheduler). Text now "Shared workspaces, on Business".
- Verdict says "Profaily's Business plan", since Submagic also sells a Business plan.

## Reviewer round 3 (December 27, 2026)
- Step 2 now "Open the video's Publish tab, where your connected accounts are listed." ("Connected accounts appear in the Publish tab with a toggle", care.submagic.co how-to-publish article). Connecting accounts is one-time setup.
- Facebook cell: round 3 proposed either a partial naming the conflict or a full "yes, Reels" to match Later and Buffer. Left as partial "Reels only" for Solomon. The row is hidden while FACEBOOK_LIVE is off.
