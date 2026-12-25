---
title: "How to ask Profaily questions in Slack"
description: "Message Profaily or mention it in a linked channel to ask what goes out, what's waiting and what failed. When you ask for a change, it posts a card and only you can confirm it."
section: "Slack"
order: 4
updated: "2026-12-25"
related:
  - "connect-slack"
  - "use-profaily-in-slack"
  - "connect-claude"
faq:
  - q: "Can Profaily make a change without asking me?"
    a: "No. It answers questions by reading your brands. For a change, it posts a card with the change, and the change is made only when the person who asked presses Confirm."
  - q: "Who can ask it?"
    a: "Team members who have connected their Profaily account. Clients named as approvers cannot."
  - q: "Does it count against my plan?"
    a: "Each message counts as one AI request in your plan's monthly allowance, the same allowance Claude and ChatGPT use. You can send up to 30 messages an hour."
  - q: "What is sent to an AI provider?"
    a: "Your question and what Profaily reads from your brands to answer it, such as video titles, captions and the calendar. It goes to OpenAI to produce the answer, with storage turned off."
---

You need [Slack connected](/help/connect-slack) and your own Profaily account connected. Profaily works as you, with your role, so it can read what you can read and propose what you could do.

## Ask a question {#ask}

- **In a channel,** mention Profaily in a channel that is linked to a brand: `@Profaily what goes out this week?` The answer is posted in the message's thread.
- **In a direct message,** open Profaily under **Apps** in Slack's sidebar, choose the **Messages** tab and write to it. It covers every brand you can open.

![A direct message to Profaily in Slack asking what goes out this week, and Profaily's answer for the brand and the dates.](/assets/help/ask-profaily-in-slack/ask-a-question.jpg)

It cannot see a channel that isn't linked to a brand. In an unlinked channel it says so.

Things you can ask:

- What goes out this week?
- What is waiting for review on Acme?
- Which destinations failed yesterday, and why?
- How many AI requests do I have left this month?

If you paste a video you shared from Slack, in a channel that follows one brand, Profaily points you to the **Make draft** button instead.

## Ask for a change {#change}

Ask in the same way: `@Profaily schedule the teaser for tomorrow at 9am on TikTok`.

If the request leaves something open, Profaily asks first. For example, asked to make a draft, it asks which file in the Media Library to use. Answer in the same conversation.

Profaily never makes the change itself. Once it has what it needs, it posts a card showing what it understood, with **Confirm**, **Edit** and **Cancel**. Only you, the person who asked, can press Confirm, and pressing it runs the change once, with your role. A card that waits too long expires, and you ask again.

## Limits {#limits}

- Each message counts as one AI request in your plan's monthly allowance, the same allowance Claude and ChatGPT use. When it is used up, Profaily says so, and commands and buttons still work.
- You can send up to 30 messages an hour.
- Only team members can ask. A client named as an approver is told that only the team can ask Profaily.
- A thread keeps your own conversation for a day. Someone else in the same thread starts their own.

## What is sent to an AI provider {#privacy}

Your question, and what Profaily reads from your brands to answer it, such as video titles, captions, the calendar and channel names, are sent to OpenAI to produce the answer. Profaily asks OpenAI not to store them. Nothing is sent unless someone asks a question.

To run your schedule from a conversation outside Slack, read [How to connect Claude to Profaily](/help/connect-claude).
