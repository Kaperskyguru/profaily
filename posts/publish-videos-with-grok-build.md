---
category: "AI & automation"
title: "Post Videos to TikTok, Reels and Shorts with Grok Build"
seoTitle: "Post Videos to TikTok, Reels and Shorts with Grok Build ({year})"
description: "Connect Profaily's MCP server to Grok Build, then ask it to schedule one video to TikTok, Instagram Reels and YouTube Shorts. Every step, with screenshots."
datePublished: "2026-12-09"
author: "Solomon Eseme"
sourcesChecked: "December 9, 2026"
cover: "Post videos with [Grok Build]"
coverShot: "cover-grok-build-review.jpg"
cta:
  href: "/help/connect-grok-build"
  label: "Connect Grok Build"
sources:
  - href: "https://docs.x.ai/build/features/mcp-servers"
    label: "xAI docs: MCP servers in Grok Build"
  - href: "https://modelcontextprotocol.io"
    label: "Model Context Protocol"
  - href: "https://datatracker.ietf.org/doc/html/rfc6749"
    label: "IETF RFC 6749: The OAuth 2.0 Authorization Framework"
  - href: "https://glama.ai/mcp/connectors/com.useprofaily.mcp/profaily-mcp"
    label: "Profaily MCP on Glama"
related:
  - "is-profaily-safe-to-connect-social-media-accounts"
  - "post-to-tiktok-reels-shorts-at-the-same-time"
faq:
  - q: "Can Grok Build post videos to TikTok, Instagram Reels and YouTube Shorts?"
    a: "Yes, through Profaily, which schedules them to go out. Once Profaily is added to Grok Build, you can ask it to upload a video, write the caption and schedule it to the channels connected to a Profaily brand. In the demo here, one prompt scheduled a video to TikTok, YouTube and Instagram."
  - q: "What is a social media MCP server?"
    a: "It is a connector that lets an AI app schedule and publish posts through a scheduler. MCP, the Model Context Protocol, is the open standard AI apps use to call other tools. Profaily's MCP server gives Grok Build, Claude and ChatGPT 30 tools for videos, drafts, schedules and reviews."
  - q: "How do I add an MCP server to Grok Build?"
    a: "Use the Add to Grok Build button on the server's Directory page, or run grok mcp add --transport http with a name and the server URL, which xAI documents. For Profaily the URL is https://mcp.useprofaily.com/mcp, and you approve it once on Profaily's page."
  - q: "Is it safe to let an AI agent post to my social media accounts?"
    a: "With Profaily you sign in on Profaily's own page, so the AI app never sees your platform passwords. It can only do what your role allows, every schedule runs as a preview before the confirmed call, and you can disconnect it any time in Settings under AI & Integrations."
  - q: "Do I need an API key to connect Profaily to Grok Build?"
    a: "No. You approve Grok Build once on Profaily's own page, using OAuth. You can disconnect it at any time in Profaily under Settings, then AI & Integrations."
  - q: "Can Grok Build post a video without a preview?"
    a: "No. Profaily's scheduling and publishing tools run twice, a preview first and then a confirmed call, so nothing is scheduled until the confirmed call. You can also send the review link to a teammate to check each platform's preview before it goes out."
  - q: "Why does Profaily's approval page say Cursor?"
    a: "Grok Build was Cursor before it was renamed, and it still introduces itself as Cursor when it signs in to Profaily. It is the same app. Check that you started from Grok Build, then approve."
  - q: "How many tools does Profaily give Grok Build?"
    a: "Thirty: twelve that only read, such as listing channels and the calendar, and eighteen that change things, such as uploading, drafting, scheduling and publishing. Grok Build lists them as 30 tools enabled."
  - q: "What can Grok Build do if I'm an Editor in Profaily?"
    a: "Only what an Editor can do: draft videos and send them for review. Scheduling and approving need a Producer or Admin role."
coverImage: "/assets/blog-featured-publish-videos-with-grok-build.jpg?v=ee587cf9"
---

I gave Grok Build one sentence and a Profaily account to see what it would do.

The sentence asked it to make a video and schedule it on my page for the next day. It found my channels, uploaded the file, wrote the caption and stopped to ask me before every call. I recorded the whole thing, and this post walks through it in order.

If you already use Profaily, this shows you how to run it from Grok Build. If you don't, it shows what an AI app can do once it can schedule posts on your channels, and which steps still need your click.

I'm Solomon, the founder of Profaily. Our MasteringBackend channels get a short every day through it, so I care a lot about the video getting out without me babysitting each platform.

## How do you post a video to TikTok, Reels and Shorts with Grok Build? {#short-answer}

Add Profaily to Grok Build from the [Grok Build Directory](https://grok-build.directory/plugins/profaily), approve it on Profaily's own page, then ask Grok Build in plain words to upload one video and schedule it to TikTok, Instagram Reels and YouTube Shorts. Grok Build calls Profaily's tools one at a time, and Profaily previews every schedule before it confirms it.

- **You add it once.** One button in the Directory installs it, and one approval page connects your Profaily account.
- **You stay in the loop.** Profaily previews every schedule before it confirms it, and the review link lets you check each platform's preview.
- **It needs a Profaily account.** The videos go to the channels you've already connected there.

## Can an AI agent post to TikTok, Instagram and YouTube? {#can-ai-post}

Yes, if it can reach a scheduler through a social media MCP server. MCP is the Model Context Protocol, the open standard AI apps use to call other tools. A social media MCP server turns requests like "schedule this video" into actions in a scheduler such as Profaily, and the scheduler publishes to your connected TikTok, Instagram and YouTube accounts.

Claude and ChatGPT can do this with a connector. Grok Build can too, and it uses the same Profaily server.

## Is it safe to let an AI agent post to your accounts? {#safe}

It depends on the connection. With Profaily, you sign in on Profaily's own page, so the AI app never sees your platform passwords. It can only do what your role allows, every schedule runs as a preview before the confirmed call, and you can disconnect it any time in Profaily under Settings, then AI & Integrations. I've written the longer answer in [is Profaily safe to connect to your social media accounts](/blog/is-profaily-safe-to-connect-social-media-accounts). Letting an AI app click through the websites for you is a different matter, and our guide to [posting through a browser or a connector](/blog/is-it-safe-to-let-claude-post-to-social-media) covers it.

## What do you need first? {#what-you-need}

A Profaily account with at least one brand that has channels connected, and Grok Build. New to Profaily? [Start your free trial](/help/start-free-trial), then connect your channels: [TikTok](/help/connect-tiktok), [Instagram](/help/connect-instagram) and [YouTube](/help/connect-youtube). Facebook works too, through [its own setup](/help/connect-facebook).

Grok Build connects with your role in the Profaily team, so it can do what you can do there and nothing more. An Editor can draft and send for review. A Producer or Admin can schedule and approve.

Two naming notes before we start. Cursor is now Grok Build, though you can still download Cursor on its own, and a few places in the app still say Cursor. Grok Bot is a separate app that shares the same plugins and directory. This post follows Grok Build. You'll see the old name a couple of times below, and I'll point it out.

## Step 1: How do you add Profaily to Grok Build? {#step-1-add}

Open Profaily's page in the [Grok Build Directory](https://grok-build.directory/plugins/profaily) and click **Add to Grok Build**. As of December 9, 2026, Profaily is listed there as the agentic social media scheduler for short-form video.

![Profaily's page in the Grok Build Directory, with the Add to Grok Build button and the server config showing https://mcp.useprofaily.com/mcp](/assets/blog/publish-videos-with-grok-build/directory.jpg)

Your browser asks to open Grok Build. Allow it, and Grok Build shows an **Install MCP server?** dialog. MCP stands for Model Context Protocol, the open standard AI apps use to talk to other tools.

![Grok Build's Install MCP server dialog for Profaily MCP, type Remote HTTPS, server URL https://mcp.useprofaily.com/mcp](/assets/blog/publish-videos-with-grok-build/install-dialog.jpg)

The name is Profaily MCP, the type is Remote HTTPS and the server address is `https://mcp.useprofaily.com/mcp`. Leave the optional fields empty and click **Install**. Grok Build writes the entry into its settings file, `~/.cursor/mcp.json`.

### Can you add it from the command line instead?

xAI documents a command for adding a remote MCP server to Grok Build: `grok mcp add --transport http <name> <url>`, with OAuth handled for you. For Profaily that would be `grok mcp add --transport http profaily https://mcp.useprofaily.com/mcp`. Run `/mcps` inside Grok Build to see your servers. I used the Directory button for this walkthrough and haven't tried the command, so use the button if you want the exact steps shown here.

## Step 2: How do you approve it in Profaily? {#step-2-approve}

Open **Customize → MCPs** in Grok Build. Profaily MCP shows **Needs authentication**. Click **Authenticate**.

![Grok Build's MCP list with Profaily MCP marked Needs authentication and an Authenticate button](/assets/blog/publish-videos-with-grok-build/needs-auth.jpg)

Your browser opens Profaily's sign-in page. Read it before you click Allow. It lists what Grok Build is asking for:

- **See your videos, channels and calendar**
- **Draft videos and upload files**
- **Schedule, publish and change scheduled videos**

![Profaily's approval page for Grok Build, listing the three permissions with Allow and Cancel buttons](/assets/blog/publish-videos-with-grok-build/consent.jpg)

The page says "Cursor wants to use your Profaily account." That's Grok Build, still introducing itself by its former name when it signs in. The page also tells you to allow it only if you started from that app. You did, so you're in the right place.

If you only want it to look around, untick the last two permissions before you click **Allow**. You sign in on Profaily's page, so Grok Build never sees your password. It receives an access token, which you can cancel whenever you like. That's how OAuth works, the sign-in standard described in [RFC 6749](https://datatracker.ietf.org/doc/html/rfc6749).

## Step 3: How do you know it's connected? {#step-3-check}

Profaily shows "Authorization complete", and back in Grok Build the server now lists **30 tools enabled**.

![Grok Build's Customize page listing Profaily MCP with 30 tools enabled](/assets/blog/publish-videos-with-grok-build/connected.jpg)

Twelve of those tools only read: listing your channels, your media and your calendar, and checking a post's status. The other eighteen change something, like uploading a file, creating a draft, scheduling or publishing. If you want to see all thirty before you commit, the [Profaily page on Glama](https://glama.ai/mcp/connectors/com.useprofaily.mcp/profaily-mcp) tests the server and scores its tool definitions and endpoint health.

[![Profaily MCP MCP connector – tool definition quality and endpoint health on Glama](https://glama.ai/mcp/connectors/com.useprofaily.mcp/profaily-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.useprofaily.mcp/profaily-mcp)

Then I asked Grok Build the simplest possible question: "Do we have Profaily installed?"

![Grok Build confirming that the Profaily MCP is configured at https://mcp.useprofaily.com/mcp](/assets/blog/publish-videos-with-grok-build/installed.jpg)

It went and read its own settings file, found the Profaily server at the right address and said it was ready. It also noticed there's no Profaily command-line tool on the machine and that the MCP is the way in.

## Step 4: How do you ask Grok Build to schedule a video? {#step-4-ask}

I typed one line: "Now create a simple video and schedule it in Solomon's page for tomorrow using Profaily."

Here is the order it used.

First it listed my teams and brands, then the channels on the Solomon Eseme brand.

![Grok Build calling Profaily to list teams and brands, then the channels on the Solomon Eseme brand, ](/assets/blog/publish-videos-with-grok-build/channels.jpg)

I hadn't given it a file, so it made one. It used ffmpeg, a free video tool, to render an eight-second vertical title card, 1080 by 1920 pixels. 

Then it uploaded the video. Profaily's upload takes three steps: ask for a signed upload address, send the file to it, then tell Profaily the upload is finished.

![Grok Build asking Profaily for an upload address, sending the 8-second clip, then marking the upload finished](/assets/blog/publish-videos-with-grok-build/upload.jpg)

Next came the draft. It wrote a caption, picked three channels and set the YouTube title.

![Grok Build creating a Profaily draft with a caption, three channels and YouTube options](/assets/blog/publish-videos-with-grok-build/draft.jpg)

Scheduling takes two calls. The first is a preview and changes nothing. Only the second, with confirmation, puts the video in the queue.

![Grok Build calling Profaily's schedule tool for the preview and then the confirmed call, for 12:30 Lagos time on December 10](/assets/blog/publish-videos-with-grok-build/preview.jpg)

## Step 5: What did it schedule? {#step-5-read}

Grok Build finished with a plain summary. The video was scheduled on the Solomon Eseme brand for Thursday, December 10, 2026 at 12:30 Lagos time, going to TikTok, YouTube, and Instagram.

![Grok Build's summary: the video scheduled on the Solomon Eseme brand for December 10 at 12:30 Lagos time on TikTok, YouTube and Instagram](/assets/blog/publish-videos-with-grok-build/summary.jpg)

It also told me that brand has no Facebook Page connected, so nothing went there. It gave me a review link and said I could cancel in Profaily before 12:30 if I changed my mind.

I hadn't told it which channels to use. It queued the three channels on that brand and said there was no Facebook Page. If you want specific ones, name them in your prompt.

At the time of writing, December 9, that video is scheduled and hasn't gone out.

## Step 6: How do you review it before it goes out? {#step-6-review}

The review link opens a public page where anyone you send it to can watch the video and comment, without signing in. It shows one preview per channel, with tabs for TikTok, YouTube Shorts and Instagram.

![Profaily's review page showing the video preview with TikTok, YouTube Shorts and Instagram tabs and a Comments panel](/assets/blog/publish-videos-with-grok-build/review.jpg)

I used it as the reviewer. I left a comment saying "This is good. I approve this", then selected words in the caption and wrote "I need more caption for Youtube." Both comments land in the draft's activity history in Profaily, where I resolved them.

![The review page with two comments: an approval, and a request for a longer YouTube caption on the highlighted words](/assets/blog/publish-videos-with-grok-build/comment.jpg)

Grok Build wrote the draft. I still watched each platform's preview and commented on the exact words before anything went out.

## What are the limits? {#limits}

- **It acts as you.** Whatever your role allows, Grok Build can do. If you're an Editor, it can draft and send for review, but it can't schedule.
- **Every tool call counts as an AI request on your plan.** The limits are on the [pricing page](/pricing).
- **The demo video is just an eight-second title card.** Grok Build made it with ffmpeg because I asked for a simple video. In real use you'd give it your own file, or ask it to pull a video from a link.
- **It picks channels unless you say.** Name the ones you want in your prompt.
- **The platforms still apply their rules.** TikTok, YouTube and Instagram can reject a post that breaks them.

## What I'd do next {#takeaway}

Connect it, then ask for something small and reversible first. A draft is a good start: it stays in Profaily until you schedule it.

Once that feels right, try the same prompt with your own video. The [help article](/help/connect-grok-build) has the setup steps in short form, and the same server also works in [Claude](/help/connect-claude) and other MCP apps.
