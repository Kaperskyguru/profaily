---
title: "How to connect Claude to Profaily"
description: "Profaily is in Claude's connector directory. Search for it in Plugins, add it, approve it in Profaily, then ask Claude to draft, check and plan your videos."
section: "AI apps"
order: 1
updated: "2026-12-01"
related:
  - "connect-chatgpt"
  - "connect-an-ai-app"
faq:
  - q: "Which Claude plans can connect Profaily?"
    a: "Profaily is in Claude's connector directory, so you can add it on any Claude plan, on the web, in the desktop app and in the Claude mobile apps. On Team and Enterprise, an Owner adds it for the organization first, then each person connects their own Profaily account."
  - q: "Is Profaily in Claude's connector directory?"
    a: "Yes. Profaily was listed in Claude's connector directory in November 2026. Search for Profaily in Claude's Plugins page and add it from there. You don't need to paste a server URL."
  - q: "Do I need an API key?"
    a: "No. Profaily signs you in with OAuth. You approve Claude once on Profaily's own page, and you can disconnect it any time in Profaily's settings."
  - q: "Can Claude post a video without asking me?"
    a: "Profaily's scheduling and publishing tools work in two steps: a preview first, then a confirmed call, and they tell Claude to show you the preview and get your yes in between. In Claude's Manual permission mode, Claude also asks you before every Profaily tool it uses."
---

Profaily works inside Claude through the Model Context Protocol (MCP), the open standard Claude uses to connect to other apps. You add Profaily once, approve it, and then ask Claude for what you want in plain words.

You need a Profaily account and a Claude account. Claude connects with the role you have in each Profaily team, so it can do what you can do there and nothing more.

## Add Profaily in Claude {#add}

Profaily is listed in Claude's connector directory, so there's no URL to copy.

1. In Claude on the web, the desktop app or the mobile app, open **Plugins** in the sidebar.
2. Search for **Profaily**. It's listed as a connector **By Profaily**.
3. Open it and click **Add**, then connect it.

![Profaily's page in Claude's connector directory: by Profaily, the agentic social media scheduler for short-form video, scanned by Anthropic, listed November 2026. On this account it's already added.](/assets/help/connect-claude/directory.jpg)

On a Team or Enterprise plan, an Owner adds Profaily first in **Organization settings → Connectors → Browse connectors**, then clicks **Add to your team**. Each person then connects it with their own Profaily account.

### Or add it as a custom connector

If you'd rather add the server yourself, or you use another MCP app:

1. Copy the Profaily server URL: `https://mcp.useprofaily.com/mcp`
2. In Claude's **Plugins** page, click **Add**, then **Add custom connector**.

![Claude's Your plugins page with the Add menu open, showing Add custom connector](/assets/help/connect-claude/add-menu.jpg)

3. In **Name**, type `Profaily`. In **MCP server URL**, paste the URL, then click **Continue**.

![The Add custom connector dialog in Claude, with Profaily as the name and https://mcp.useprofaily.com/mcp as the server URL](/assets/help/connect-claude/add-dialog.jpg)

Free accounts can have one custom connector. Adding Profaily from the directory doesn't use it up.

## Approve Claude in Profaily {#approve}

Claude opens Profaily's sign-in page. Sign in if you aren't already, and Profaily shows what Claude is asking for:

- **See your videos, channels and calendar**
- **Draft videos and upload files**
- **Schedule, publish and change scheduled videos**

To let Claude only look, untick the last two before you click **Allow**. You go straight back to Claude, and Profaily shows in your connectors list.

![Profaily's approval page listing the three permissions, with Allow and Cancel buttons](/assets/help/connect-claude/approve.jpg)

Claude can only do what your role allows. An Editor can draft and send videos for review, but can't schedule them. A Producer or Admin can schedule, approve and retry.

## Check it works {#verify}

Start a new chat and ask:

> What's scheduled on my Profaily calendar this week?

If Claude's permissions are set to **Manual**, it asks you before each Profaily tool. **Allow once** lets that one call through. **Always allow** stops it asking for that tool. In Claude's **Auto** mode, it checks risky actions for you and may go ahead without asking, but Profaily's scheduling tools still preview first and tell Claude to get your yes before the confirmed step.

![Claude asking for permission to use List Media Library files from Profaily, with Decline, Always allow and Allow once buttons](/assets/help/connect-claude/permission.jpg)

You'll find the same steps in Profaily under **Settings → AI & Integrations → Claude**.

## If it doesn't connect {#troubleshoot}

- **You can't add Profaily.** On Team and Enterprise, an Owner adds it for the organization first. Ask yours to add it from **Browse connectors**.
- **Claude says the server can't be reached** (custom connector only). Check the URL ends in `/mcp` and starts with `https://`.
- **The approval page says the link has expired.** Start again from Claude. The sign-in link is short-lived on purpose.
- **Claude can't schedule.** Your role in that Profaily team is probably Editor. Ask Claude to send the video for review instead, or ask an Admin to change your role.

## Disconnect Claude {#disconnect}

In Profaily, open **Settings → AI & Integrations**. Under **Connected**, click **Disconnect** next to Claude. It loses access straight away. You can also remove the connector in Claude's Plugins page.

To see what you can ask once it's connected, read [Profaily for ChatGPT and Claude](/mcp). To compare this with letting Claude post from your browser, read [is it safe to let Claude post to social media](/blog/is-it-safe-to-let-claude-post-to-social-media).
