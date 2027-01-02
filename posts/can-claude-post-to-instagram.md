---
category: "AI & automation"
title: "Can Claude Post to Instagram? How to Connect It and Schedule Reels"
seoTitle: "Can Claude Post to Instagram? How to Connect It ({year})"
description: "Yes, with a posting tool's connector and a Business or Creator account. How to connect Claude to Instagram, what it can post, and what it can't do."
datePublished: "2027-01-02"
author: "Solomon Eseme"
sourcesChecked: "January 2, 2027"
cover: "Post to Instagram [from Claude]"
coverShot: "ch-instagram-composer.jpg"
sources:
  - href: "https://developers.facebook.com/documentation/instagram-platform/content-publishing"
    label: "Meta for Developers: Instagram content publishing (updated June 30, 2026)"
  - href: "https://www.enrichlabs.ai/blog/instagram-mcp"
    label: "Enrich Labs: Instagram MCP options for Claude and ChatGPT (updated December 23, 2026)"
  - href: "https://postfa.st/blog/connect-claude-to-instagram"
    label: "PostFast: How to connect Claude to Instagram (read January 2, 2027)"
related:
  - "is-it-safe-to-let-claude-post-to-social-media"
  - "can-claude-post-to-social-media"
  - "schedule-instagram-reels-from-desktop"
faq:
  - q: "Can Claude post to Instagram for me?"
    a: "Yes, once you connect it to a posting tool that publishes to Instagram. Claude sends your video and caption to the tool, and the tool posts through Instagram's official API. Without a connector, Claude can write the post but you have to upload it."
  - q: "Can Claude post to a personal Instagram account?"
    a: "Not through a connector that uses the official API. Instagram only lets outside tools publish to professional accounts, meaning Business or Creator. Switching is free and you do it in Instagram's settings."
  - q: "Can Claude Cowork or Claude Code post to Instagram?"
    a: "Yes, both can use connectors. Check that your posting tool's setup page covers the one you use."
  - q: "Is it safe to connect Instagram to Claude?"
    a: "It's the lower-risk option if you sign in on Instagram's or Facebook's own page and the tool uses the official API. Avoid any tool that asks for your Instagram password, and disconnect tools you've stopped using."
  - q: "Can Claude reply to Instagram comments and DMs?"
    a: "Only with a connector built for comments or messages, and not every posting tool has one. Strangers' messages can contain instructions meant to trick Claude, so have it draft replies for you to send."
  - q: "Can Claude make Instagram Reels?"
    a: "Claude can write the script, the shot list and the caption. Turning those into a finished video takes a video tool or your phone. Once the video exists, Claude can schedule it through a connector."
  - q: "Can I connect Claude to Instagram for free?"
    a: "Claude lets you add connectors on every plan, including Free. The posting tool has its own plans, so check what it costs and whether its Claude connector is included."
coverImage: "/assets/blog-featured-can-claude-post-to-instagram.jpg?v=d4825d9c"
---

Claude can post to Instagram if you connect it to a posting tool first. Without one, it can write the caption but you'd normally upload the post yourself. You also need a Business or Creator account, because Instagram doesn't let outside tools post to personal ones.

Once it's set up, you give Claude a video and a caption, check the preview, and the tool posts it through Instagram's official API.

We make Profaily, one of those tools, so we benefit if you choose one. The steps below work with any of them. They're for founders and small teams who already have the videos and want to stop uploading them by hand.

## What can Claude do on Instagram? {#what-it-can-do}

It depends on the connector and on what Instagram allows. Here's what Meta's publishing API allowed when we checked on January 2, 2027.

| On Instagram | Can Claude do it through a connector? |
|---|---|
| Post a Reel | Yes |
| Post a photo | Yes, as a JPEG. Check whether your tool converts other formats |
| Post a carousel | Yes, up to 10 photos or videos |
| Post a Story | Yes, if the tool supports it |
| Post a trial Reel | Yes, if the tool supports it |
| Add a song from Instagram's library | Don't count on it. Put the sound in the video before you upload, or finish the post in the app |
| Use Instagram's filters or shopping tags | No, the API leaves them out |
| Answer comments or messages | Only with a connector made for it |
| Post to a personal account | No |

The posting rules come from [Meta's content publishing page](https://developers.facebook.com/documentation/instagram-platform/content-publishing), updated June 30, 2026.

## Step 1: Switch to a professional account {#step-1}

Open your Instagram profile. If you see a category such as "Software company" or "Digital creator" under your name, you already have one. The category can be hidden, so check the menu below if you're not sure.

To switch:

1. Tap the menu at the top right of your profile.
2. Tap **Account type and tools**, then **Switch to professional account**.
3. Choose **Business** or **Creator**.

It's free. Instagram renames these menus now and then, so search its settings for "professional account" if yours look different.

## Step 2: Pick a connector that posts {#step-2}

Meta doesn't offer an Instagram posting connector for Claude, according to [Enrich Labs](https://www.enrichlabs.ai/blog/instagram-mcp), which reviewed the options in December 2026. Every one you'll find is made by another company, and they do different jobs:

- **Publishing connectors** draft, schedule and post.
- **Analytics connectors** read your numbers. On their own, they don't post.
- **Comment and message connectors** reply to people.

"Connect Instagram to Claude" can mean any of the three, so check that yours says it can publish.

Then look at how it signs you in. It should send you to Instagram's or Facebook's own page. Some open-source connectors ask for your Instagram password or a browser cookie. Enrich Labs says those work outside the official API and carry a risk of losing the account. We'd skip them.

Claude can also click through Instagram in your browser without a connector. That's riskier, and our guide to [letting Claude post from your browser](/blog/is-it-safe-to-let-claude-post-to-social-media) explains why.

## Step 3: Connect your accounts {#step-3}

There are two connections to make, in this order:

1. **Instagram to the posting tool.** Sign in on Instagram's or Facebook's page and read what the tool asks for. Publishing and basic account details are enough to post.
2. **The posting tool to Claude.** In Claude, connectors are under **Plugins**. Search for the tool there and add it. If it isn't listed, add it as a custom connector with the address the tool gives you.

Then ask Claude: "Which Instagram account can you post to?" If you run more than one, make sure it names the right one.

## Step 4: Tell Claude what Instagram needs {#step-4}

Put these in your first message:

- **The video.** Claude doesn't accept video files as chat attachments, so upload it to the posting tool first and use its exact file name. Some tools also take a share link.
- **The format.** Say "Reel", "carousel" or "photo post".
- **The caption.** Instagram allows 2,200 characters, and the first line matters most because the rest is folded away.
- **The time, with a time zone.**
- **Extras,** such as a collaborator's username, or that it should go out as a trial Reel.

A prompt you can copy:

> Schedule launch-demo.mp4 as an Instagram Reel on @youraccount for Tuesday at 12:30 PM Eastern. Caption: [your caption]. Show me the preview first and wait for my yes.

## Step 5: Check the preview and the first post {#step-5}

Read the account name, the caption and the time before you say yes. Claude may also show its own permission box for the tool. Choose **Allow once** there, so it asks again next time.

After the first Reel goes out, open Instagram and watch it. Check the cover, the sound and where the caption gets cut.

If it didn't go out, don't send it again straight away. Instagram can reject a video it sees as a repeat. Read the error in the tool first, or work through our guide to [scheduled posts not posting](/blog/scheduled-posts-not-posting).

## How many posts can Claude make a day? {#limits}

Up to 50 or 100 in 24 hours, depending on which part of Meta's page you read. A carousel counts as one post.

You don't need to get near either number. We'd start with one Reel a day or fewer.

## How to do this in Profaily {#in-profaily}

Profaily posts Reels, photos and carousels to Instagram, and it's listed in Claude's connector directory. The same video can go to TikTok, YouTube and Facebook in the same step.

Say you run a small app on your own and have a 40-second demo ready.

1. In Profaily, an Admin connects the account. Open **Settings**, then **Brands**, the **···** next to your brand, **General** and **Connect a channel**. Click **Connect** next to Instagram and sign in on Instagram's page. Our [Instagram setup page](/help/connect-instagram) shows each screen.
2. In Claude, open **Plugins**, search for **Profaily** and add it.
3. Upload the demo to your Profaily Media Library, or share a Google Drive, Dropbox or OneDrive link with Claude.
4. Send the prompt from Step 4. Claude shows you Profaily's preview with the time and whether Instagram accepts the video.
5. Say yes. The Reel goes on your Profaily calendar for Tuesday.

You can also ask Claude to add up to three collaborators, share the video to your Story if it runs 3 to 60 seconds, or send it out as a trial Reel. In Profaily, those options look like this:

![Instagram options in Profaily's Schedule window, with the trial Reel switch turned on](/assets/blog/can-claude-post-to-instagram/ig-reel-options.jpg)

Profaily asks Instagram for two permissions: one to see basic account details and one to publish. It can't open your messages or answer comments, so Claude can't do either through it.

[Try Profaily free for 14 days](https://app.useprofaily.com/auth/register?utm_source=blog&utm_medium=article&utm_campaign=can-claude-post-to-instagram "button")

## Frequently asked questions {#faq}

### Can Claude post to Instagram for me?

Yes, once you connect it to a posting tool that publishes to Instagram. Claude sends your video and caption to the tool, and the tool posts through Instagram's official API. Without a connector, Claude can write the post but you have to upload it.

### Can Claude post to a personal Instagram account?

Not through a connector that uses the official API. Instagram only lets outside tools publish to professional accounts, meaning Business or Creator. Switching is free and you do it in Instagram's settings.

### Can Claude Cowork or Claude Code post to Instagram?

Yes, both can use connectors. Check that your posting tool's setup page covers the one you use.

### Is it safe to connect Instagram to Claude?

It's the lower-risk option if you sign in on Instagram's or Facebook's own page and the tool uses the official API. Avoid any tool that asks for your Instagram password, and disconnect tools you've stopped using.

### Can Claude reply to Instagram comments and DMs?

Only with a connector built for comments or messages, and not every posting tool has one. Strangers' messages can contain instructions meant to trick Claude, so have it draft replies for you to send.

### Can Claude make Instagram Reels?

Claude can write the script, the shot list and the caption. Turning those into a finished video takes a video tool or your phone. Once the video exists, Claude can schedule it through a connector.

### Can I connect Claude to Instagram for free?

Claude lets you add connectors on every plan, including Free. The posting tool has its own plans, so check what it costs and whether its Claude connector is included.

## Related guides

- [Is it safe to let Claude post to Instagram?](/blog/is-it-safe-to-let-claude-post-to-instagram)
- [Is it safe to let Claude post to social media from your browser?](/blog/is-it-safe-to-let-claude-post-to-social-media)
- [Can Claude post to social media? TikTok, YouTube and Facebook too](/blog/can-claude-post-to-social-media)
- [Can Claude post to TikTok?](/blog/can-claude-post-to-tiktok)
- [Can Claude post to Facebook?](/blog/can-claude-post-to-facebook)
- [Can Claude upload videos to YouTube?](/blog/can-claude-upload-to-youtube)
- [How to schedule Instagram Reels from desktop](/blog/schedule-instagram-reels-from-desktop)
- [How to schedule Instagram trial Reels](/blog/schedule-instagram-trial-reels)
- [Instagram Reels not sharing to Facebook? How to fix it](/blog/instagram-reels-not-sharing-to-facebook)
