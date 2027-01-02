---
category: "AI & automation"
title: "Can Claude Post to Social Media? How to Post Videos to TikTok, Instagram and YouTube From Claude"
seoTitle: "Can Claude Post to Social Media? Posting Videos From Claude ({year})"
description: "Not by itself. With a posting tool's connector, Claude can schedule your videos to TikTok, Instagram, YouTube and Facebook. The setup, rules and prompts."
datePublished: "2027-01-01"
author: "Solomon Eseme"
sourcesChecked: "January 1, 2027"
cover: "Post your videos [from Claude]"
coverShot: "mcp-4-review.jpg"
sources:
  - href: "https://developers.tiktok.com/doc/content-posting-api-get-started"
    label: "TikTok for Developers: Content Posting API, get started (updated December 16, 2026)"
  - href: "https://developers.tiktok.com/doc/content-sharing-guidelines"
    label: "TikTok for Developers: Content Sharing Guidelines (updated November 30, 2026)"
  - href: "https://developers.google.com/youtube/data/reference/rest/v3/videos/insert"
    label: "YouTube Data API: Videos insert (updated December 3, 2026)"
  - href: "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
    label: "Claude Help Center: Upload files to Claude (read January 1, 2027)"
  - href: "https://metricool.com/schedule-tiktok-videos-claude/"
    label: "Metricool: How to schedule videos on TikTok with Claude (updated December 14, 2026)"
related:
  - "is-it-safe-to-let-claude-post-to-social-media"
  - "post-to-tiktok-reels-shorts-at-the-same-time"
  - "how-to-get-client-approval-on-videos-before-they-post"
faq:
  - q: "Can Claude post to social media for me?"
    a: "Not on its own. Claude has no access to your accounts until you connect a posting tool through a connector, also called an MCP server. Once connected, Claude can draft, schedule and sometimes publish posts through that tool, which does the actual posting."
  - q: "Can Claude post to TikTok?"
    a: "Yes, through a posting tool whose TikTok app has passed TikTok's Content Posting API audit. Until an app passes that audit, TikTok restricts every post it sends to private viewing, so check that your first video shows as public."
  - q: "Can Claude post to Instagram?"
    a: "Yes, through a connected posting tool, and Reels schedule the same way as other posts. Instagram only lets outside tools publish to professional accounts, so a personal account has to switch to a business or creator account first."
  - q: "Can Claude post to YouTube?"
    a: "Yes, through a connected tool that publishes with the YouTube Data API. Give Claude a title and the privacy setting you want, because an upload that leaves privacy out goes out as public. If the tool's API project hasn't passed Google's audit, YouTube keeps its uploads private."
  - q: "Can I attach a video file in Claude and have it posted?"
    a: "Usually not. Claude's upload help lists documents and images, not video files, so the usual route is a share link to the file or a video already in your posting tool's library. Make the link open the file itself, shared as anyone with the link."
  - q: "Is it safe to let Claude post to my social accounts?"
    a: "That depends on the tool and how you set it up. Pick a tool that signs in with OAuth instead of asking for passwords, keep Claude asking before each action until you trust it, and use a tool that shows a preview and waits for your yes before anything goes out."
  - q: "Do I need Claude Code to post from Claude?"
    a: "No. Connectors work in Claude on the web, the desktop app and the mobile apps. Claude Code is useful if you want to script a batch or upload files from your computer, but you don't need it to schedule a video."
coverImage: "/assets/blog-featured-can-claude-post-to-social-media.jpg?v=acaaf5e7"
---

Claude can't post to social media on its own. It has no access to your TikTok, Instagram, YouTube or Facebook accounts. Connect a posting tool to Claude through a connector, and Claude can schedule your videos through that tool, which does the posting with each platform's official API.

Setup takes about ten minutes, once. After that, scheduling one video from a Claude chat takes a couple of minutes, most of it spent checking the preview.

We make Profaily, so we have a stake in this topic. This guide is for founders who film their own product videos and already work in Claude, and for social media managers who want to run a week of short videos from one chat. It covers posting videos you've already made, not making them with AI.

[Download the free prompt set for posting a video from Claude (CSV)](/assets/blog/can-claude-post-to-social-media/claude-video-posting-prompts.csv)

## What can Claude do on social media without a connector? {#without-a-connector}

Without a connector, Claude can write everything around the video: captions, YouTube titles, hooks, a posting plan for the week. You then copy that into each app and upload the video yourself.

Some people point a browser agent, such as Claude in Chrome, at the upload screens. It works for a one-off, but it's slow and breaks when an app changes its screens. The agent also works inside your signed-in accounts, and X says scripting its website may lead to permanent suspension. For a regular posting habit, a connector is the better route. Our guide on [whether it's safe to let Claude post from your browser](/blog/is-it-safe-to-let-claude-post-to-social-media) covers each platform's rule.

A connector is a link between Claude and another app, built on MCP, the Model Context Protocol. MCP is the open standard Claude uses to talk to other software. A posting tool's connector lets Claude upload, draft and schedule in that tool the way you would.

## Step 1: Pick a posting tool that has a Claude connector {#step-1}

Pick one tool that posts video to every platform you use and connects to Claude. Buffer, Hootsuite, Metricool and Planoly all published Claude connector guides in the second half of 2026, and Profaily has one too, but coverage differs.

Some connectors only cover text networks such as X, Threads and LinkedIn. Check five things before you commit:

| Question | Why it matters |
|---|---|
| Does it post video to TikTok, Instagram Reels, YouTube Shorts and Facebook? | Many Claude connectors were built for text posts first |
| Is it in Claude's connector directory, or a custom connector? | A directory connector takes a click to add; a custom one needs its server URL |
| Does it sign in with OAuth, or ask for an API key? | OAuth means no key sitting in a settings file |
| Does it show a preview and wait for your yes? | This is what stops a wrong caption going out |
| Can you limit what Claude may do? | Read-only or draft-only access is useful in week one |

If you post for clients, also check for roles and approvals. A junior editor's Claude should be able to draft a video but not schedule it.

## Step 2: Connect the tool and keep Claude asking first {#step-2}

Add the tool from Claude's connector directory, which sat under **Plugins** in Claude's sidebar in December 2026, or add it as a custom connector with the server URL the tool gives you. Then sign in to the tool and approve Claude.

On the approval page, give Claude only what you need. If the tool lets you leave out scheduling and publishing for now, do that until you've seen how Claude uses it.

In Claude, keep the permission setting that asks before each tool call. You'll click "Allow once" a few times a day at first, and each click shows you the action before it runs.

## Step 3: Put the video where the tool can reach it {#step-3}

Claude doesn't carry the video itself. The posting tool has to fetch the file from somewhere.

Claude's help center lists documents and images as the files you can upload to a chat, not video (read January 1, 2027). Metricool's Claude guide says the same in practice: attaching a video to the chat doesn't work, so paste a link instead (December 2026).

Three ways that work:

1. **Upload it to the tool's media library first**, then tell Claude the file name.
2. **Share it from Google Drive or Dropbox** as "Anyone with the link", and paste the link to the file itself, not the folder. If the video is on your phone, save it to Drive or Dropbox from the share sheet first.
3. **Use a direct download link** from your own storage, one that opens the video file rather than a web page.

Export a vertical 9:16 MP4 before you upload. Our [video limits guide](/blog/tiktok-reels-shorts-facebook-video-limits) has each platform's length and size rules.

## Step 4: Give Claude what each platform asks for {#step-4}

Each platform asks for a few details that a person normally picks by hand. Put them in your first message so Claude doesn't guess.

| Platform | What to tell Claude | The rule behind it |
|---|---|---|
| TikTok | The privacy setting (Everyone, Friends or Only me), whether comments, Duet and Stitch are on, and whether the video promotes your own brand or someone else's | TikTok's guidelines say the user must pick privacy with no default, interaction settings start off, and commercial content must be disclosed (November 2026) |
| Instagram | That it's a Reel, the caption, any collaborator | Outside tools can only publish to professional (business or creator) accounts, a rule of Meta's API as of December 2026 |
| YouTube | A title, the description, whether it's made for kids, and the privacy setting | The YouTube Data API posts an upload as public when privacy is left out (December 2026) |
| Facebook | Which Page, and the caption | Scheduling tools post to Facebook Pages, not personal profiles (December 2026) |

TikTok's guidelines also ask you to confirm its music usage terms before a post goes out (November 2026), so expect your tool to show that line. If you post your own product, the commercial disclosure is usually "Your brand".

There's no setting that makes a YouTube upload a Short. YouTube files it as a Short from its vertical or square shape and length, which our [YouTube Shorts scheduling guide](/blog/how-to-schedule-youtube-shorts) explains.

Typing these details every time gets old. Put your defaults (time zone, privacy, comments on, not made for kids) in the instructions of a Claude Project and post from chats inside it. Our [guide to posting one video everywhere](/blog/post-to-tiktok-reels-shorts-at-the-same-time) covers whether one caption can serve all four apps.

## Step 5: Ask for a preview, then give the go-ahead {#step-5}

Ask Claude to check the video against every destination and show you the plan before anything is scheduled. A good preview names the time, the time zone and whether each platform accepted the video.

A prompt that works:

> Schedule the video "launch-demo.mp4" to TikTok, Instagram Reels, YouTube Shorts and our Facebook Page tomorrow at 12:30 PM Eastern. Caption: [your caption]. YouTube title: [your title], not made for kids, public. TikTok: public, comments on. Show me the preview first and wait for my yes.

Read the time and the time zone first. A video scheduled for 12:30 in the wrong zone goes out hours off.

If you want someone else to see the video before it goes out, ask Claude to send it for review instead of scheduling it. Our guide to [client approval on videos](/blog/how-to-get-client-approval-on-videos-before-they-post) covers how to run that.

## Step 6: Check the first video on each app {#step-6}

After your first scheduled video goes out, open each app and look at it as a viewer would.

On TikTok, check that it shows as public. TikTok restricts every post from an app that hasn't passed its Content Posting API audit to private viewing (December 2026). TikTok also says unaudited apps can post only to accounts set to private. If your video shows as "Only me" even though you asked for public, ask the tool's support whether its TikTok app has passed the audit.

On YouTube, check the video isn't private. The YouTube Data API reference says videos uploaded from unverified API projects created after July 28, 2020 are restricted to private until the project passes Google's audit.

If a video is missing on one platform, read the error in the tool before you try again. Our guide to [scheduled posts not posting](/blog/scheduled-posts-not-posting) walks through the common causes.

## How to do this in Profaily {#in-profaily}

Profaily is a connector in Claude's directory that posts video to TikTok, Instagram, YouTube and Facebook.

1. In Claude, open **Plugins**, search for **Profaily** and add it. Or add a custom connector with `https://mcp.useprofaily.com/mcp`.
2. Sign in to Profaily and approve Claude. You can untick **Draft videos and upload files** and **Schedule, publish and change scheduled videos** to let Claude only look.

![Profaily's approval page for Claude with three permissions: See your videos, channels and calendar; Draft videos and upload files; Schedule, publish and change scheduled videos](/assets/blog/can-claude-post-to-social-media/approve.jpg)

3. Give Claude a video from your Profaily Media Library, or a Google Drive, Dropbox or OneDrive share link. Profaily brings it in and checks it before it can be scheduled.
4. Ask Claude to schedule it. Profaily's scheduling tools return a preview first, with the time and whether each channel accepts the video, and ask Claude to get your yes before the confirmed step.

Before scheduling to TikTok, Claude can ask Profaily whether your TikTok channel will publish as "Only me" and whether the TikTok account needs to be set to Private first. Profaily reports both for each TikTok channel.

![Claude asking for permission to use List Media Library files from Profaily, with Decline, Always allow and Allow once](/assets/blog/can-claude-post-to-social-media/permission.jpg)

Claude can only do what your role in the Profaily team allows. An Editor's Claude can draft a video and send it for review, and nothing is scheduled until a Producer or Admin approves it. The review link opens the video with no sign-in, so a client can watch it first.

![A video drafted from Claude waiting in review in Profaily, with Request changes and Approve and schedule buttons](/assets/blog/can-claude-post-to-social-media/review.jpg)

The screenshots show Profaily's own demo brand. The full setup is in our help page on [connecting Claude](/help/connect-claude), and you can disconnect Claude any time in Profaily's settings.

## What can't Claude do when posting videos? {#limits}

Claude doesn't watch or edit your video. It reads the file name, your caption and what the tool reports back, so a wrong cut or a typo burned into the video gets through unless you watch it first.

It also can't go beyond what the platforms allow any outside app to do. TikTok effects and many licensed songs can only be added in the TikTok app, and a tool can only set what the platform's API offers. If a video needs those, use your tool's reminder option, where it sends you a notification at the scheduled time, and finish the post on your phone.

Claude won't tell you a post failed unless you ask, so check once a week.

## What prompts should I use to post a video from Claude? {#prompts}

These are the prompts in the [free CSV](/assets/blog/can-claude-post-to-social-media/claude-video-posting-prompts.csv), with what to check after each one.

1. **Check the connection:** "What channels can you post to, and which brand or account is each one?" Check that every account is the right one before you post anything.
2. **Bring in the video:** "Add this video to my library: [link]. Tell me when it's ready." Check the file name and length it reports.
3. **Draft, don't schedule:** "Draft this video for TikTok, Instagram Reels, YouTube Shorts and our Facebook Page with this caption: [caption]. Don't schedule it." Check each platform's caption and title.
4. **Preview the time:** "Show me when this would go out in Eastern time and whether every platform accepts it. Don't confirm yet." Check the time zone.
5. **Confirm:** "Yes, schedule it as previewed." Check the reply says scheduled, not published.
6. **Weekly check:** "What went out this week, and did anything fail or go out late?" Check any failed platform in the tool.

## FAQ {#faq}

### Can Claude post to social media for me?

Not on its own. Claude has no access to your accounts until you connect a posting tool through a connector, also called an MCP server. Once connected, Claude can draft, schedule and sometimes publish posts through that tool, which does the actual posting.

### Can Claude post to TikTok?

Yes, through a posting tool whose TikTok app has passed TikTok's Content Posting API audit. Until an app passes that audit, TikTok restricts every post it sends to private viewing, so check that your first video shows as public.

### Can Claude post to Instagram?

Yes, through a connected posting tool, and Reels schedule the same way as other posts. Instagram only lets outside tools publish to professional accounts, so a personal account has to switch to a business or creator account first.

### Can Claude post to YouTube?

Yes, through a connected tool that publishes with the YouTube Data API. Give Claude a title and the privacy setting you want, because an upload that leaves privacy out goes out as public. If the tool's API project hasn't passed Google's audit, YouTube keeps its uploads private.

### Can I attach a video file in Claude and have it posted?

Usually not. Claude's upload help lists documents and images, not video files, so the usual route is a share link to the file or a video already in your posting tool's library. Make the link open the file itself, shared as anyone with the link.

### Is it safe to let Claude post to my social accounts?

That depends on the tool and how you set it up. Pick a tool that signs in with OAuth instead of asking for passwords, keep Claude asking before each action until you trust it, and use a tool that shows a preview and waits for your yes before anything goes out.

### Do I need Claude Code to post from Claude?

No. Connectors work in Claude on the web, the desktop app and the mobile apps. Claude Code is useful if you want to script a batch or upload files from your computer, but you don't need it to schedule a video.

## Related guides {#related}

- [Can Claude post to Instagram?](/blog/can-claude-post-to-instagram)
- [Can Claude post to TikTok?](/blog/can-claude-post-to-tiktok)
- [Can Claude post to Facebook?](/blog/can-claude-post-to-facebook)
- [Can Claude upload videos to YouTube?](/blog/can-claude-upload-to-youtube)
- [The full short-form video publishing workflow](/blog/short-form-video-publishing-workflow)
- [How to post to TikTok, Reels and Shorts at the same time](/blog/post-to-tiktok-reels-shorts-at-the-same-time)
- [Post videos to TikTok, Reels and Shorts with Grok Build](/blog/publish-videos-with-grok-build)
- [Is it safe to let Claude post to social media from your browser?](/blog/is-it-safe-to-let-claude-post-to-social-media)
- [Is it safe to connect your social media accounts to a scheduler?](/blog/is-profaily-safe-to-connect-social-media-accounts)
- [Can you bulk upload Reels? How to batch schedule Reels, Shorts and TikToks](/blog/bulk-upload-and-schedule-reels)
- [How to schedule YouTube Shorts on desktop and phone](/blog/how-to-schedule-youtube-shorts)
