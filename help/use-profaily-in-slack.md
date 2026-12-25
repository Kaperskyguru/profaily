---
title: "How to use Profaily in Slack"
description: "Review, comment, schedule and retry videos in Slack: what each card does, the /profaily commands, how a video you share becomes a draft, and when summaries and reminders arrive."
section: "Slack"
order: 2
updated: "2026-12-25"
related:
  - "connect-slack"
  - "approve-videos-before-they-post"
  - "why-a-post-failed"
faq:
  - q: "Can an Editor approve a video in Slack?"
    a: "No. In Slack you have the role you have in Profaily. An Editor can make drafts and send them for review. A Producer or Admin approves and schedules."
  - q: "Where do comments go?"
    a: "A reply in the thread of a card becomes a comment on the video in Profaily, and comments made in Profaily appear in the same thread."
  - q: "Can I turn a Slack message into a draft?"
    a: "Yes. Use Send to Profaily on the message: it opens a draft form with the message's text filled in."
  - q: "When are summaries posted?"
    a: "A daily summary is posted at the time you choose, and a weekly summary on the weekday and time you choose, in the brand's time zone."
---

Everything below happens in a channel you [linked to a brand](/help/connect-slack#link), or in the **App Home** tab of Profaily in Slack. In Slack you act with the role you have in Profaily, so a button that your role doesn't allow tells you so and changes nothing.

## Review a video {#review}

When a video is sent for review, a card is posted with the brand, the caption, the destinations, the time asked for and a **Watch the video** link.

- **Approve** schedules it for the time asked for. If that time has passed, it takes the next open slot.
- **Request changes** opens a form for a note, then sends the video back with that note.
- **Open** opens the video in Profaily.

The card updates in place to say who approved it or asked for changes. If someone else decided first, Profaily tells you who and leaves it as it was. Only a Producer or Admin can approve.

## Comment {#comment}

Reply in a card's thread and your reply becomes a comment on the video in Profaily. Comments made in Profaily appear in that thread. Resolving a comment stays in Profaily.

## See what went out {#results}

When a video has gone out, a result card links to each destination. When a destination failed, the card gives the reason and a **Retry** button, which asks you to confirm and then sends that destination again. Fix the cause first, such as reconnecting the channel, or it will fail again.

## Make a draft from a video you share {#draft}

In a channel that follows one brand:

1. Drop a video in the channel, or paste a Google Drive, Dropbox or OneDrive link, or a link to a file in Slack.
2. Profaily posts a message only you can see: **Make a draft from …?** Press **Make draft**.
3. Profaily imports the video and, when it is ready, posts the draft with **Edit**, **Send for review**, **Schedule** and **Publish now**.

The video is imported with your role, so an Editor can make drafts but not schedule them. A link to a Slack file works only if you could open that file in Slack yourself.

In a channel that follows several brands, use **Send to Profaily** instead: open a message's **More actions** menu, choose **Send to Profaily**, and pick the brand.

Press **Edit** on a draft to change its caption, title or destinations. A caption in a Slack form can hold up to 3,000 characters. If a video's caption is longer, Profaily tells you so; edit that one in Profaily.

## Commands {#commands}

Type these in any channel where Profaily is, and send them. Only you see the answer. Your first command asks you to connect your Profaily account, as [Connect Slack](/help/connect-slack#account) describes. Type `/profaily help` at any time to see this list in Slack.

![Profaily's reply to /profaily help in Slack, listing the commands, visible only to the person who typed it.](/assets/help/use-profaily-in-slack/help-reply.jpg)

| Command | What it does |
|---|---|
| `/profaily today` · `week` | What is going out today, or in the next 7 days. |
| `/profaily drafts` · `reviews` · `failed` · `health` | Drafts to finish, videos waiting for review, destinations that failed, and channel health. |
| `/profaily new` · `schedule` | Make a draft, or schedule one of your drafts. |
| `/profaily access` | Who is on the team, their roles and brands. |
| `/profaily invite @person role [brand]` | Invite someone with a role of admin, producer, editor or viewer. Admins only. |
| `/profaily role @person role [brand]` | Change someone's role. Admins only. |
| `/profaily link` · `digest` · `approvers` | Set up the channel: brands and updates, summaries and reminders, client approvers. Admins only. |

An invite sent from Slack is the same invite as in the app, with the same seat limits, and the person gets the same email.

## Your day in Slack {#day}

- **App Home.** Open Profaily under **Apps** in Slack's sidebar and choose the **Home** tab. It lists the videos waiting for you, what goes out today and your drafts, with **New video** and **Open Profaily** buttons. When nothing needs you, it says **Nothing needs you right now.**

  ![Profaily's Home tab in Slack, with the New video and Open Profaily buttons and the line Nothing needs you right now.](/assets/help/use-profaily-in-slack/app-home.jpg)

- **Summaries.** Admins can turn on a daily summary, a weekly summary, or both for a channel. A summary says what goes out, what is waiting and what failed. To set them up:
  1. In the channel, type `/profaily digest` and send it. A form titled **Summaries and reminders** opens.
  2. Choose a **Daily summary at** time, a **Weekly summary on** weekday and a **Weekly summary at** time. Leave a time empty to turn that summary off. Times are in the brand's time zone.
  3. Press **Save**.

  ![The Summaries and reminders form in Slack, with the daily and weekly summary times and the reminder hours.](/assets/help/use-profaily-in-slack/summaries-and-reminders.jpg)

  The same choices are on the channel's row in Settings → AI & Integrations → Slack.
- **Reminders.** When a video has waited for review longer than the hours set under **Remind about a review waiting longer than (hours)** in the same form (24 by default), Profaily mentions the people who still owe a decision in the card's thread.

To let a client approve in a shared channel, read [Approve videos in Slack](/help/approve-videos-in-slack).
