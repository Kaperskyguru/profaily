---
draft: true
title: "How to let clients approve videos in Slack"
description: "Share a channel with your client, name the people who may approve for a brand, and they approve, request changes and comment from Slack without a Profaily account. You can require a client approval as well as the team's."
section: "Slack"
order: 3
updated: "2026-12-22"
related:
  - "connect-slack"
  - "approve-videos-before-they-post"
  - "use-profaily-in-slack"
faq:
  - q: "Does a client need a Profaily account?"
    a: "No. A team admin names them as an approver for a brand, and they approve from the Slack channel they share with you."
  - q: "What can a named client do?"
    a: "Approve, request changes with a note, and comment in a card's thread. They cannot create, edit, schedule or publish videos."
  - q: "What can the rest of the people in a shared channel do?"
    a: "They can read the cards. Only people named as approvers for the brand can decide."
  - q: "What if the client leaves the channel?"
    a: "Their approver rights for the brands that channel follows end, unless another linked channel that follows the same brand still has them in it."
---

You need to be an **Admin** of the Profaily team, with [Slack connected](/help/connect-slack) and a channel linked to the brand. The client's channel is shared with your Slack workspace through **Slack Connect**.

## Name a client as an approver {#name}

1. Open **Settings → AI & Integrations → Slack** and find **Client approvers**.
2. Choose the **Channel**, then the **Person** in that channel. The list is the people in the channel, including people from other companies.
3. Choose the **Brand** they approve for, and type their **Company**, for example Acme.
4. Press **Add approver**.

You can also do this in Slack with `/profaily approvers` in the channel.

To remove an approver, press **Remove** next to their name. They can no longer approve at once.

## What the client sees and does {#client}

The client sees each review card in the shared channel, with a link to watch the video, and can:

- **Approve.** The video is scheduled for the time asked for, as the team member who named them.
- **Request changes.** They write a note and the video goes back to the team.
- **Comment.** A reply in the card's thread becomes a comment on the video.

In Profaily, their decision and comments show their name and company, marked as coming from Slack, for example **Ada Obi (Acme) · via Slack**.

Other people in a shared channel can read the cards but cannot decide.

## Ask for the team's approval and the client's {#signoff}

By default, one approval from a Producer, an Admin or a named client schedules the video.

To require both, open **Settings → AI & Integrations → Slack** and, under **Client sign-off**, tick **Client must approve too** for the brand. The brand needs at least one named approver. Then a video needs a team approval and a client approval, in either order, and the second one schedules it. While it waits, the card reads **Team pending** or **Client pending**, and the video in Profaily shows **Waiting on client** or **Waiting on team**.

If either side asks for changes, the round ends. When the video is sent again, both approvals are needed again. If the video is edited after one side approved, that approval no longer counts.

## If it doesn't work {#troubleshoot}

- **The client is told "Ask the team to re-add you as an approver."** The admin who named them is no longer a Producer or Admin on the brand. Another admin needs to add them again.
- **The client can't press Approve.** They aren't named as an approver for that brand, or they have left the channel.
- **The person isn't in the list.** They need to be in the channel first. Add them to the shared channel in Slack, then try again.
