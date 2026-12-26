#### Blotato facts (blotato.com, checked December 10, 2026; re-checked December 26, 2026)
- Blotato is live and sold today. It schedules and publishes to 13 platforms: X, LinkedIn, Facebook, Instagram, Pinterest, TikTok, Threads, Bluesky, YouTube, Slack, Discord, Telegram and Google Business Profile. Telegram added December 14, 2026. ("Publish now or schedule on 13 platforms." /social-media-scheduler; /ai-info verified December 17, 2026; help.blotato.com/support/faqs; re-checked December 26, 2026)
- Its pitch is "built first for the AI agent that runs your social media": one account lets Claude, ChatGPT or n8n schedule posts, read analytics on 8 of 13 platforms and answer Instagram and Facebook comments and DMs. (/social-media-scheduler, "Facts checked November 2026")
- The help center lists the same publishing platforms and says Substack and WordPress/blogs are not supported. (help.blotato.com/support/faqs, no date)
- Blotato has no changelog; the FAQ says to watch in-app notifications for new features. (help.blotato.com/support/faqs, no date)
- In the web app you publish from the Post editor: open a draft, attach a video with Photo / Video > Upload, then Schedule, pick accounts (and any required Page, board or channel) and choose Now, Pick a time or Next free slot time. (help.blotato.com/start/posts, no date)
- Facebook destinations need a Page selected when you schedule. (help.blotato.com/start/posts, no date)
- Future scheduled posts show in the Calendar; published posts show under Posts > Published. (help.blotato.com/start/posts, no date)
- The Calendar is a week view that groups posts into time blocks. It can hold posts for several destinations, and the help page says to read each post's status there. No drag-to-reschedule is documented; you reschedule from Posts > Scheduled. (help.blotato.com/web-app-getting-started/calendar.md, no date)
- Weekly slots: you set a local time, weekdays and eligible accounts. A post sent with "Next free slot time" takes a matching slot. A slot "is a timing rule, not a scheduled post." (help.blotato.com/web-app-features/content-calendar/create-schedule.md, no date)
- The scheduler page says posts can go to the "next open slot" in a weekly posting schedule, and the queue shows in the web app calendar. (/social-media-scheduler, "Facts checked November 2026")
- Drafts live under the DRAFTS button in the Post editor. AI Agent drafts are saved only in the browser where you made them and don't sync across devices. The page does not mention tags, labels or folders. (help.blotato.com/tips-and-tricks/working-on-multiple-drafts, no date)
- You can move a scheduled post back to drafts from Posts > Scheduled. (help.blotato.com/web-app-getting-started/calendar.md, no date)
- If you select several accounts on one draft, the same caption goes to each. The help says to ask Chat to rewrite it for a platform and to select only that account. For several videos, use one draft per video. (help.blotato.com/start/posts, no date)
- The older Remix screen has per-platform tabs and generates up to 5 posts at a time. (help.blotato.com/start/posts, no date)
- In the API and n8n/Make, each platform request has its own caption (content.text), and YouTube also has its own title. (help.blotato.com/blog/post-videos-tiktok-reels-shorts-one-workflow, no date)
- For YouTube, the post text becomes the description and a title field becomes the video title. Web app posts default to Unlisted. Custom thumbnails and playlists are supported; tags are not. (help.blotato.com/platforms/youtube/faqs, no date)
- The YouTube API needs a title (up to 100 characters), privacyStatus (public, private or unlisted) and shouldNotifySubscribers. "Blotato does not convert YouTube video." (/api/youtube, "Updated November 2026")
- YouTube decides whether a video shows as a Short: under 3 minutes and vertical. (help.blotato.com/platforms/youtube/faqs, no date)
- Blotato caps YouTube at 10 posts per channel per 24 hours on Solo and 25 on Team and Agency. This is Blotato's own limit, not YouTube's. (help.blotato.com/platforms/youtube/faqs, no date)
- Instagram carousels take up to 10 images or videos. TikTok image posts use JPEG or WebP. (help.blotato.com/tips-and-tricks/social-platform-requirements, no date)
- TikTok supports video (MP4/MOV, up to 1 GB, or 400 MB on Solo) and photo slideshows. "Blotato does not automatically convert TikTok videos." (help.blotato.com/platforms/tiktok/supported-posts-and-media, no date)
- In the web app, carousels and slideshows are built slide by slide ("Upload Image" per slide, up to 20 MB each, optional overlay text). Visual templates can also generate them. (help.blotato.com/support/faqs, no date)
- Blotato "validates media for the destination platform and performs supported conversions when required", but only after you submit, in its processing queue. Automatic video conversion only works on videos up to 120 seconds. (help.blotato.com/api-and-mcp-concepts/media-uploads-and-conversion.md, no date)
- Post status filters are Scheduled, Published and Failed. FAILED means a permanent publishing error; CANCELED means the schedule was removed. (help.blotato.com/support/faqs, no date)
- You read the exact error for each failed post under Posts > Failed or in Logs. For Instagram, the error "comes from Instagram/Meta, not Blotato." Several entries tell you to retry from Posts > Failed. (help.blotato.com/support/errors.md, no date)
- Help advises checking whether a post already went out before you retry: "Do not submit a replacement while the original outcome is unknown." (help.blotato.com/start-with-an-ai-agent/publishing-status.md, no date)
- Each destination is submitted separately, and results are reported per destination. (help.blotato.com/claude-skills/claude-skills/post-scheduler, no date)
- In n8n, "All six platforms publish in parallel. If one fails, the others still complete." (help.blotato.com/blog/post-videos-tiktok-reels-shorts-one-workflow, no date)
- Blotato supports "one user per account" with "no separate teammate logins, roles, or audit trail". To share access, a teammate signs in with your email and login code. "Native multi-user and team-member access is not live yet, and there is no firm release date." (help.blotato.com/settings/team-access, no date)
- When one login manages several clients, there are "no separate client logins, roles, or per-client permissions". A master agency account is "not available yet." (help.blotato.com/support/faqs, no date)
- There is no built-in approval feature. The help suggests moving a post to drafts to review it, or adding an approval step in an automation. (help.blotato.com/support/faqs, no date)
- The scheduler page says: "One user per Blotato account" and "No approval step before a scheduled post goes live." (/social-media-scheduler, "Facts checked November 2026")
- Team and Agency plans add client invite links. Clients use them to connect their own social accounts without signing up for Blotato. (help.blotato.com/support/faqs, no date; blotato.com/pricing)
- You can create several Brands, each with its own Brand Kit (voice, audience, topics, visuals). Brands are not linked to social accounts: "Social accounts are not linked to a brand." (help.blotato.com/settings/faqs, no date)
- The MCP server works with Claude.ai, Claude Desktop/Cowork, Claude Code, ChatGPT (desktop and web), Codex, Cursor, VS Code and others. It needs a paid plan; the trial does not include it. (help.blotato.com/start-with-an-ai-agent/mcp/setup.md, no date)
- The MCP tool blotato_create_post takes scheduledTime or useNextFreeSlot. There are 35 tools in all, including calendar list/update/delete, analytics, comments, DMs and AI visuals. No campaign-planning tool is listed. (help.blotato.com/api/mcp/tools, no date)
- Blotato publishes free Claude Skills (post-writer, post-grader, post-scheduler, repurpose and others). post-scheduler sends one approved post to one or more destinations. It does not plan campaigns. (help.blotato.com/claude-skills/claude-skills/post-scheduler, no date)
- Its strengths beyond scheduling: AI image and video generation (credits), visual templates for carousels, quote cards and infographics, AI avatar/faceless video, repurposing from a YouTube URL or text, Instagram/Facebook comment and DM inbox, DM automations, analytics on 8 platforms, a REST API and n8n/Make nodes. (help.blotato.com/support/faqs; blotato.com/pricing; /social-media-scheduler)

## Workflow evidence
How you send one short video to TikTok, Reels and Shorts in Blotato's web app (all steps from help.blotato.com/start/posts unless noted):
1. Connect TikTok, Instagram and YouTube under Accounts (my.blotato.com/accounts). (help.blotato.com/start/posts)
2. Open the Post editor, start a draft (New draft or ask the AI Agent), click Photo / Video > Upload and wait for the attachment. (help.blotato.com/start/posts; help.blotato.com/tips-and-tricks/working-on-multiple-drafts)
3. Write the caption. Selecting several accounts on one draft sends the same caption to each; to tailor one, ask Chat to revise it and select only that account. Fill in the YouTube title (posting fails if it is empty) and change privacy from the default Unlisted. (help.blotato.com/start/posts; help.blotato.com/platforms/youtube/faqs)
4. Select the draft > Schedule, choose the accounts, and under Publish time choose Now, Pick a time or Next free slot time (weekly slots must exist first). (help.blotato.com/start/posts; help.blotato.com/web-app-features/content-calendar/create-schedule.md)
5. Check each destination's result in Posts > Published / Failed and read any error there before you retry. (help.blotato.com/start/posts; help.blotato.com/support/errors.md)
- Alternative route documented by Blotato: n8n or Make with one "Publish Post" node per platform, the same video URL, and per-platform fields (TikTok privacyLevel, Instagram mediaType reel, YouTube title/privacyStatus). (help.blotato.com/blog/post-videos-tiktok-reels-shorts-one-workflow)
- Fair hero line material: Blotato is an AI-agent-first publisher and creator. It has strong MCP/API/n8n support, AI video, image and carousel generation, and a comments/DM inbox with DM automations, across 12 platforms.

## Prices (blotato.com/pricing, checked December 10, 2026)
- Solo: $29/mo; no yearly plan ("Solo, Team and Agency are billed monthly"); no brand limit listed; 5 connected accounts (+$5/mo each extra); channels = accounts; 1 user ("no seat fees", one user per account); 200 queued scheduled posts, 9-month horizon, 400 MB uploads, YouTube 10 posts/channel/24h; no approvals; 7-day trial, card required.
- Team: $97/mo; no yearly plan; no brand limit listed; 50 connected accounts (+$3/mo each); channels = accounts; 1 user (no team logins despite the name; adds client invite links); 1,000 queued posts, 14-month horizon, 1 GB uploads, YouTube 25/channel/24h; no approvals; 7-day trial, card required.
- Agency: $197/mo; no yearly plan; no brand limit listed; 100 connected accounts (+$2/mo each); channels = accounts; 1 user; 10,000 queued posts, 16-month horizon, 1 GB uploads, YouTube 25/channel/24h; no approvals; 7-day trial, card required, plus a dedicated support channel.
- AI credits: Solo 1,250, Team 7,500, Agency 15,000 per month (roll over; extra $6 per 1,000). API and MCP are on every paid plan but not the trial. (blotato.com/pricing; www.blotato.com/pricing.md "effective 2026-11-24")
- Trial limits: 5 accounts, 5 published posts, 5 scheduled posts, 7-day scheduling horizon, 300 AI credits, 1 brand kit, no API/MCP. Generating an API key ends the trial and starts billing. (blotato.com/pricing; help.blotato.com/support/faqs)
- Currency: prices are shown with "$" and the pricing.md says USD. There is no currency or region switcher and no non-USD billing on Blotato's pages. Legacy yearly plans are being moved to monthly billing. (blotato.com/pricing; www.blotato.com/pricing.md)
- Solo pick: Solo, $29/mo. Its 5 accounts cover TikTok, Instagram and YouTube, so the 3-channel USD price is $29/mo (pricing is per plan with an account allowance, not per channel).
- Team pick: none exists. No Blotato plan has team members, roles or approvals; every plan is one user per account. The plan named "Team" ($97/mo) adds account slots and client invite links, not teammates.

## Do NOT say
- "Blotato has no calendar" or "no queue": it has a week-view Calendar, weekly slots and "Next free slot time."
- "Blotato can't do per-platform captions": the API/n8n route sets a caption per platform, and the web app has Remix per-platform tabs. Only one draft sent to several accounts shares a caption.
- "Blotato has no YouTube title field": it does (required).
- "Blotato doesn't do carousels/images": Instagram carousels (10 items), TikTok photo slideshows and carousel templates are documented.
- "Blotato doesn't convert media": it converts automatically for videos up to 120 s (but not TikTok or YouTube videos, per those pages). Don't call this one-tap or call it absent.
- "Blotato never shows platform errors": failed posts show the exact error per post, including Meta's own for Instagram.
- "Blotato has no email alerts on failure" / "no retry": neither is documented either way. Retrying from Posts > Failed is mentioned. Say "not shown."
- "Blotato has no bulk import": no CSV, Drive or Dropbox import is documented in the web app, but n8n/Make templates pull from Google Sheets/Airtable. Say "not shown in the app."
- "Blotato has no MCP" or "is weak on AI": MCP and AI are its core strength.
- "Blotato charges per user/seat" or "has yearly discounts": it says no seat fees, and billing is monthly only.
- "The Team plan includes team members": it does not (one user per account).
- "Blotato can't plan a campaign with AI": no campaign tool is documented, but the AI Agent can generate several drafts from one prompt. Say "not shown."
- Don't claim TikTok goes to drafts/inbox rather than straight to publishing; the pages don't say either way beyond direct publish fields.

## Row verdicts
- calendar: yes — week-view Calendar of scheduled posts — help.blotato.com/web-app-getting-started/calendar.md
- scheduling: yes — Pick a time or Next free slot — help.blotato.com/start/posts
- queue: yes — weekly slots per account, next free slot — help.blotato.com/web-app-features/content-calendar/create-schedule.md
- drafts: partial — drafts yes, browser-only; no tags shown — help.blotato.com/tips-and-tricks/working-on-multiple-drafts
- import: none — no CSV/Drive/Dropbox import shown — help.blotato.com/llms.txt (no matching page)
- tiktok: yes — direct video and photo posts — help.blotato.com/platforms/tiktok/supported-posts-and-media
- instagram: yes — Reels by default for video — help.blotato.com/blog/post-videos-tiktok-reels-shorts-one-workflow
- youtube: yes — videos; YouTube decides Short vs long — help.blotato.com/platforms/youtube/faqs
- facebook: yes — publishes to a selected Facebook Page — help.blotato.com/start/posts
- captions: partial — per-platform via API/Remix; one draft shares caption — help.blotato.com/start/posts
- ytTitle: yes — required title field, 100 characters — /api/youtube
- variables: none — no caption variables shown — help.blotato.com/llms.txt (no matching page)
- images: yes — images, IG carousels, TikTok slideshows — help.blotato.com/tips-and-tricks/social-platform-requirements
- ytImages: none — no image-to-YouTube slideshow shown — /api/youtube
- ready: none — checks run after submit, not before — help.blotato.com/api-and-mcp-concepts/media-uploads-and-conversion.md
- fix: partial — auto-converts videos ≤120 s; no one-tap fix — help.blotato.com/api-and-mcp-concepts/media-uploads-and-conversion.md
- status: partial — Failed list with each post's platform error — help.blotato.com/support/errors.md
- email: none — no failure emails shown — help.blotato.com/settings/faqs
- retry: yes (changed in review round 3) — each destination its own post; retry from Posts > Failed — help.blotato.com/support/errors.md
- team: none — one user per account; team access not live — help.blotato.com/settings/team-access
- roles: none — "no separate teammate logins, roles" — help.blotato.com/settings/team-access
- approvals: none — "No approval step before" posting — /social-media-scheduler
- brandAccess: none — no per-person account permissions — help.blotato.com/support/faqs
- mcp: yes — Claude and ChatGPT MCP; scheduledTime and next slot — help.blotato.com/api/mcp/tools
- campaigns: partial (changed in review round 2) — Claude batches a week of posts into your slots via MCP — blotato.com/blog/automate-social-media-with-claude-cowork

## Review round 1 (December 10, 2026)
- ytImages: video templates take your own images ("Image Slideshow with Text Overlays") and export an MP4 ("Slideshow OFF: Exports an MP4 video file"); posting it to YouTube is a separate step. Marked partial. (help.blotato.com/web-app-features/videos/faqs)
- Comments and DMs are Instagram and Facebook only. (/social-media-scheduler)
- Status: each post reads Scheduled, Published or Failed, with the platform's error; each destination is reported separately. Marked yes. (help.blotato.com/web-app-getting-started/calendar; help.blotato.com/support/errors)
- Fix: conversion limited to videos up to 120 seconds; "Blotato does not automatically convert TikTok videos." (help.blotato.com/api-and-mcp-concepts/media-uploads-and-conversion; help.blotato.com/platforms/tiktok/supported-posts-and-media)
- Import cross confirmed: "Blotato has no native CSV import"; "no direct integration with Dropbox, Google Drive." Email cross confirmed: Blotato's blog says to build a notification step in n8n or Make. (help.blotato.com/support/faqs)

## Review round 2 (December 10, 2026)
- Campaigns: Blotato's blog shows Claude planning a week and scheduling it through the MCP: "batching a week of content is one conversation"; "Set your weekly slots once and let the agent fill them." No campaign tool of its own, so partial, as on the Buffer and Metricool pages. (blotato.com/blog/automate-social-media-with-claude-cowork)
- Email cross confirmed again: Blotato's guide says to add "a Slack or email module" yourself. (blotato.com/blog/fix-silent-failures-social-media-n8n-make)

## Review round 3 (December 10, 2026)
- Retry: "Each destination is its own post with its own status"; "In the web app, retry from the Posts > Failed screen." Retrying resends only the failed destination, so yes (as on the Buffer page). (blotato.com/blog/social-media-api-errors; help.blotato.com/support/errors)

## Re-check December 26, 2026
- Every cell, step, lede and verdict re-checked against Blotato's own pages. Only changes: hero lede "a dozen" to "13 networks" (Telegram added Dec 14); fix text adds YouTube ("Blotato does not automatically convert YouTube videos." help.blotato.com/rest-api-reference/publish-post/media).
- Blotato now "checks uploaded media against the target platform before publishing" and "A validation error without a supported conversion stops publication" (media page). The page (REST API reference) does not say when the check runs, and no check before scheduling is shown, so `ready` stays with no cell.
- Instagram internal server errors: Blotato "auto-retries the post 2 times" (help.blotato.com/support/errors).
- Team access: still "one user per account"; "Native multi-user and team-member access is not live yet" (help.blotato.com/settings/team-access). FAQ: "Blotato does not have a built-in approval-link feature in the web app."
- New since Dec 10 (blog): Telegram (Dec 14), Zapier (Dec 16), WordPress plugin (Dec 20), Hermes plugin (Dec 21), Postman (Dec 24), viaSocket (Dec 25). None is bulk video import, approvals or failure email.
- Slack: Blotato publishes text and images into Slack channels; no video, no approving or drafting inside Slack (/slack, "Updated November 2026"; /blog/blotato-slack-integration, Nov 16, 2026).
- Prices unchanged: Solo $29/mo, monthly billing only, 5 accounts, 200 scheduled posts, no seat fees, one user, no approvals, 7-day trial with card. Team $97, Agency $197. (/pricing, /ai-info, December 26, 2026)
- Reviewer round 1 proposed a `ready` partial for the publish-time media check. Not taken: the page shows a check "before publishing" but no check before you schedule (reviewer round 2 agreed). Workflow lede now names a use case (a founder posting a product demo).
- Lead for the next audit: help.blotato.com/api/publish-post says Facebook "Video posts must use 'reel'". The facebook cell ("To a Page you pick") still holds.

## Slack (checked December 26, 2026)
- Publishes text and images into Slack channels; no video, no approving or drafting inside Slack. (blotato.com/slack, "Updated November 2026")
