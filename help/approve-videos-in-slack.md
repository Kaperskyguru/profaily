---
title: "How to let clients approve videos in Slack"
description: "Share a channel with your client, name the people who may approve for a brand, and they approve, request changes and comment from Slack without a Profaily account. You can require a client approval as well as the team's."
section: "Slack"
order: 3
updated: "2026-12-25"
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

You need three things before you start:

- You are an **Admin** of the Profaily team.
- [Slack is connected](/help/connect-slack) and a channel is linked to the client's brand.
- The client is in that channel. A channel is shared with another company through **Slack Connect**, which is Slack's own feature: share the channel with the client from Slack, and the client accepts the invite from their own workspace. Slack's help center explains the steps.

Link the shared channel to **one brand only**, the client's. A shared channel that follows several brands shows every one of them to the people from the other company.

## Name a client as an approver {#name}

Naming someone makes their **Approve** and **Request changes** a real decision on that brand's videos, so name only people you trust to make it. There are two ways to do it. Use whichever you prefer.

**In Profaily**

1. Open **Settings → AI & Integrations → Slack** and scroll to **Client approvers**. Until you name someone it reads **No client approvers yet.**
2. Under the empty list, choose the **Channel**. This is the shared channel.
3. Choose the **Person in the channel**. The list shows the people in that channel, including people from other companies.
4. Choose the **Brand they approve**, and type their **Company**, for example Acme.
5. Press **Add approver**.

![The Client approvers section of the Slack settings, with the Channel, Person, Brand and Company fields and the Add approver button.](/assets/help/approve-videos-in-slack/approvers-settings.jpg)

**In Slack**

1. In the shared channel, type `/profaily approvers` and send it.
2. A form titled **Client approvers** opens. Under **Add an approver from this channel**, pick the person.
3. Under **For which brand**, pick the brand. Under **Their company**, type the company.
4. Press **Save**. The form lists everyone already named for the channel, or **No client approvers named yet.**

![The Client approvers form in Slack, with the person, brand and company fields and a Save button.](/assets/help/approve-videos-in-slack/approvers-modal.jpg)

To remove an approver, press **Remove** next to their name under **Client approvers** in Settings. They can no longer decide, straight away.

If the person you want isn't in the list, they aren't in the channel yet. Add them to the shared channel in Slack, then try again.

## What the client sees and does {#client}

The client sees each review card in the shared channel, with a link to watch the video, and can:

- **Approve.** The video is scheduled for the time asked for, as the team member who named them.
- **Request changes.** They write a note and the video goes back to the team.
- **Comment.** A reply in the card's thread becomes a comment on the video.

In Profaily, their decision and comments show their name and company, marked as coming from Slack, for example **Ada Obi (Acme) · via Slack**.

Other people in a shared channel can read the cards but cannot decide. The client never signs in to Profaily and sees nothing outside the shared channel and the video link on the card.

## Ask for the team's approval and the client's {#signoff}

By default, one approval from a Producer, an Admin or a named client schedules the video.

To require both:

1. Name at least one approver for the brand, as above. The setting does not appear before that.
2. Open **Settings → AI & Integrations → Slack**. A **Client sign-off** section now appears under **Client approvers**.
3. Tick **`<brand name>`: client must approve too** for the brand. Only brands that have a named approver are listed.

A video then needs a team approval and a client approval, in either order, and the second one schedules it. While it waits, the card reads **Team pending** or **Client pending**, and the video in Profaily shows **Waiting on client** or **Waiting on team**.

If either side asks for changes, the round ends. When the video is sent again, both approvals are needed again. If the video is edited after one side approved, that approval no longer counts.

## If it doesn't work {#troubleshoot}

- **The client is told "Ask the team to re-add you as an approver."** The admin who named them is no longer a Producer or Admin on the brand. Another admin needs to add them again.
- **The client can't press Approve.** They aren't named as an approver for that brand, or they have left the channel.
- **The person isn't in the list.** They need to be in the channel first. Add them to the shared channel in Slack, then try again.
- **There is no Client sign-off section.** No approver is named yet. Add one and it appears.

To see what the team does with the same cards, read [Use Profaily in Slack](/help/use-profaily-in-slack).
