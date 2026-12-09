---
title: "How to connect Grok Build to Profaily"
description: "Add Profaily's MCP server to Grok Build from its Directory, approve it in Profaily, then ask Grok Build to upload, draft and schedule your videos."
section: "AI apps"
order: 2
updated: "2026-12-09"
related:
  - "connect-claude"
  - "connect-an-ai-app"
faq:
  - q: "Is Profaily in the Grok Build Directory?"
    a: "Yes. As of December 9, 2026, Profaily has a page in the Grok Build Directory with an Add to Grok Build button. You don't need to type a server URL, though it is https://mcp.useprofaily.com/mcp if you want to add it by hand."
  - q: "Why does Profaily's approval page say Cursor?"
    a: "Grok Build was Cursor before it was renamed, and when it signs in to Profaily it still introduces itself as Cursor. It is the same app you just clicked Authenticate in. Check that you started from Grok Build, then approve."
  - q: "Do I need an API key?"
    a: "No. Profaily signs you in with OAuth. You approve Grok Build once on Profaily's own page, and you can disconnect it any time in Profaily's settings."
  - q: "Can Grok Build post a video without a preview?"
    a: "No. Profaily's scheduling and publishing tools run twice, a preview first and then a confirmed call, so nothing is scheduled until the confirmed call."
---

Profaily works inside Grok Build through the Model Context Protocol (MCP), the open standard AI apps use to connect to other tools. You add Profaily once, approve it, and then ask Grok Build for what you want in plain words.

You need a Profaily account with your channels connected ([start a free trial](/help/start-free-trial), then connect [TikTok](/help/connect-tiktok), [Instagram](/help/connect-instagram) or [YouTube](/help/connect-youtube)) and Grok Build on your computer. Cursor is now Grok Build, though Cursor can still be downloaded separately. Grok Bot is a separate app that shares the same plugins and directory; these steps are for Grok Build. Grok Build connects with the role you have in each Profaily team, so it can do what you can do there and nothing more.

## Add Profaily in Grok Build {#add}

Profaily is listed in the [Grok Build Directory](https://grok-build.directory/plugins/profaily), so there's no URL to copy.

1. Open Profaily's page in the [Grok Build Directory](https://grok-build.directory/plugins/profaily). It's described as the agentic social media scheduler for short-form video.
2. Click **Add to Grok Build**. Your browser asks to open Grok Build. Allow it.

![Profaily's page in the Grok Build Directory, with the Add to Grok Build button and the server config showing https://mcp.useprofaily.com/mcp](/assets/help/connect-grok-build/directory.jpg)

3. Grok Build asks **Install MCP server?** The name is Profaily MCP, the type is Remote HTTPS and the server URL is `https://mcp.useprofaily.com/mcp`. The other fields are optional and stay empty. Click **Install**.

![Grok Build's Install MCP server dialog for Profaily MCP, type Remote HTTPS, server URL https://mcp.useprofaily.com/mcp](/assets/help/connect-grok-build/install-dialog.jpg)

Grok Build saves the server in its MCP settings file, `~/.cursor/mcp.json`. The folder still carries the old Cursor name.

Prefer the command line? xAI documents `grok mcp add --transport http <name> <url>` for remote MCP servers, so for Profaily it is `grok mcp add --transport http profaily https://mcp.useprofaily.com/mcp`. Run `/mcps` in Grok Build to see your servers. The steps in this article use the Directory button, which is the route I tested.

## Approve Grok Build in Profaily {#approve}

After the install, open **Customize → MCPs** in Grok Build. Profaily MCP shows **Needs authentication**. Click **Authenticate**.

![Grok Build's MCP list with Profaily MCP marked Needs authentication and an Authenticate button](/assets/help/connect-grok-build/needs-auth.jpg)

Your browser opens Profaily's sign-in page. Sign in if you aren't already. Profaily shows what Grok Build is asking for:

- **See your videos, channels and calendar**
- **Draft videos and upload files**
- **Schedule, publish and change scheduled videos**

The page says "Cursor wants to use your Profaily account" and warns you to allow it only if you started from that app. Cursor is Grok Build's former name, and it still uses it when it signs in. If you started from Grok Build, go ahead. To let it only look, untick the last two before you click **Allow**.

![Profaily's approval page for Grok Build, listing the three permissions with Allow and Cancel buttons](/assets/help/connect-grok-build/consent.jpg)

You see "Authorization complete". Go back to Grok Build. Profaily MCP now shows 30 tools enabled.

![Grok Build's Customize page listing Profaily MCP with 30 tools enabled](/assets/help/connect-grok-build/connected.jpg)

Grok Build can only do what your role allows. An Editor can draft and send videos for review, but can't schedule them. A Producer or Admin can schedule, approve and retry.

## Check it works {#verify}

Start a new chat in Grok Build and ask:

> Do we have Profaily installed?

Grok Build looks in its MCP settings and tells you whether Profaily is there. Then try a real request:

> What's scheduled on my Profaily calendar this week?

Profaily's scheduling tools preview first and run the confirmed step only after you say yes.

![Grok Build confirming that the Profaily MCP is configured at https://mcp.useprofaily.com/mcp](/assets/help/connect-grok-build/installed.jpg)

You'll find the same steps in Profaily under **Settings → AI & Integrations**. For a full walk-through that ends with a scheduled video, read [how to publish videos with Grok Build and Profaily](/blog/publish-videos-with-grok-build).

## Check the server before you add it {#glama}

Profaily is also listed on Glama, a directory that tests MCP servers and scores their tool definitions and endpoint health. You can read the result before you install anything.

[![Profaily MCP MCP connector – tool definition quality and endpoint health on Glama](https://glama.ai/mcp/connectors/com.useprofaily.mcp/profaily-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.useprofaily.mcp/profaily-mcp)

## If it doesn't connect {#troubleshoot}

- **Profaily MCP still says Needs authentication.** Click **Authenticate** again. Your browser opens Profaily's sign-in page.
- **The browser doesn't open Grok Build after Add to Grok Build.** Allow the prompt your browser shows, or add the server by hand in **Customize → MCPs** with the URL `https://mcp.useprofaily.com/mcp`.
- **The approval page says the link has expired.** Start again from **Authenticate**. The sign-in link is short-lived on purpose.
- **Grok Build can't schedule.** Your role in that Profaily team is probably Editor. Ask Grok Build to send the video for review instead, or ask an Admin to change your role.

## Disconnect Grok Build {#disconnect}

In Profaily, open **Settings → AI & Integrations**. Under **Connected**, click **Disconnect** next to Grok Build. It loses access straight away. You can also remove Profaily from Grok Build's MCP list.

To see what you can ask once it's connected, read [Profaily for ChatGPT and Claude](/mcp).
