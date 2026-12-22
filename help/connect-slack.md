---
draft: true
title: "How to connect Slack to Profaily"
description: "A team admin adds Profaily to Slack in Settings → AI & Integrations → Slack, links a channel to a brand with /profaily link, and each person connects their own Profaily account the first time they use it. It's on Business and Agency."
section: "Slack"
order: 1
updated: "2026-12-22"
related:
  - "use-profaily-in-slack"
  - "approve-videos-in-slack"
  - "invite-your-team"
faq:
  - q: "Which plans can use Slack?"
    a: "Business and Agency. On a Creator plan, the Slack screen in Settings invites you to upgrade."
  - q: "Who can add Profaily to our Slack workspace?"
    a: "An Admin of the Profaily team, on a Business or Agency plan. If your Slack workspace requires approval for new apps, a Slack admin approves it first."
  - q: "Do I need to invite Profaily to a channel?"
    a: "For a private channel, yes: invite Profaily first, then link the channel. For a public channel, Profaily joins when you link it."
  - q: "Does Profaily see our Slack messages?"
    a: "Profaily only acts on what is meant for it: files and links shared in a channel you linked, replies in the thread of a Profaily card, and messages that mention or are sent to Profaily. It keeps no other message."
---

You need to be an **Admin** of your Profaily team, and the team owner needs a Business or Agency plan. You also need to be allowed to add apps to your Slack workspace. If you aren't, Slack asks an admin to approve it.

## Add Profaily to Slack {#add}

1. In Profaily, open **Settings → AI & Integrations**.
2. Open **Slack** and press **Add to Slack**.
3. Slack asks which workspace to use and what Profaily may do. Read it and press **Allow**.

You land back in Profaily with the message **Slack is connected.** and the Slack screen shows your workspace's name.

If you manage several Profaily teams, choose the team at the top of the Slack screen first. One Slack workspace can serve several of your teams.

## Link a channel to a brand {#link}

A linked channel is where a brand's videos waiting for review, comments, publishing results and channel alerts are posted.

1. For a private channel, invite Profaily first: type `/invite @Profaily` in the channel. A public channel needs no invite.
2. In the channel, type `/profaily link`.
3. Choose the **Brands** the channel follows. A channel can follow one brand, several, or all of them. Tick **Also follow brands added to the team later** to follow new brands as they are created.
4. Under **Updates**, choose what it posts: **Reviews**, **Comments**, **Publishing results** and **Channel health**.
5. Press **Link**.

The channel now appears under **Channels** in Settings → AI & Integrations → Slack, where you can change the same choices later, add a daily or weekly summary, and set when a review reminder is posted.

Two warnings can appear on a channel's row:

- **Everyone in your Slack workspace can see this brand's activity in this channel.** The channel is public. Link a private channel if the brand's activity should stay with a few people.
- **People from other companies in this channel will see every brand it follows.** The channel is shared with another company (Slack Connect) and follows more than one brand. Link it to one brand instead.

## Connect your own Profaily account {#account}

Each person connects once, so that what they do in Slack is done as them and with their role.

1. Use any Profaily command, such as `/profaily today`.
2. Profaily replies with a **Connect your Profaily account** button. Press it.
3. Sign in to Profaily if you aren't already, check the Slack account named on the page is yours, and press **Connect**.

You see **Your Slack account is connected. You can close this tab.** To disconnect your account later, open **Settings → Your user** and press **Unlink** next to it.

## If it doesn't work {#troubleshoot}

- **Add to Slack answers "Slack is on Business and Agency."** The team's owner is on a Creator plan. Upgrade the plan, or choose a team owned by a Business or Agency account.
- **Slack shows an error after Allow.** Start again from Profaily, in the same browser. The install is tied to the browser that started it, and the link expires after ten minutes.
- **"Invite @Profaily to the channel first."** The channel is private. Type `/invite @Profaily` in it and link it again.
- **A channel shows "Profaily was removed from this channel."** Someone removed the app from the channel. Add it back, then press **Resume** on the channel's row.
- **Nothing is posted.** Check that the update you expect is ticked on the channel's row, and that the video belongs to a brand the channel follows.

## Disconnect Slack {#disconnect}

In Profaily, open **Settings → AI & Integrations → Slack** and press **Disconnect Slack**. Profaily removes your channel links and stops posting. The app is removed from your Slack workspace unless another of your Profaily teams still uses it.

You can also remove the app in Slack. Profaily stops straight away, and the Slack screen shows that access was removed.

To use Profaily in the channels you linked, read [Use Profaily in Slack](/help/use-profaily-in-slack).
