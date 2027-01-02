---
category: "AI & automation"
title: "Can Claude Post to TikTok? How to Connect It and Post Publicly"
seoTitle: "Can Claude Post to TikTok? How to Connect It ({year})"
description: "Yes, with a posting tool TikTok has reviewed. Which Claude TikTok connectors can post, why some only post privately, and the steps to set one up."
datePublished: "2027-01-02"
author: "Solomon Eseme"
sourcesChecked: "January 2, 2027"
cover: "Post to TikTok [from Claude]"
coverShot: "ch-tiktok-composer.jpg"
sources:
  - href: "https://developers.tiktok.com/docs/en/content-sharing-guidelines"
    label: "TikTok for Developers: Content Sharing Guidelines (updated August 4, 2026)"
  - href: "https://sociality.io/blog/connect-tiktok-to-claude/"
    label: "Sociality: How to connect TikTok to Claude (checked November 23, 2026)"
  - href: "https://postfa.st/blog/connect-claude-to-tiktok"
    label: "PostFast: How to connect Claude to TikTok (updated December 9, 2026)"
related:
  - "is-it-safe-to-let-claude-post-to-social-media"
  - "can-claude-post-to-social-media"
  - "post-to-tiktok-reels-shorts-at-the-same-time"
faq:
  - q: "Can Claude post TikToks for you?"
    a: "Yes, through a posting tool's connector. Claude sets the caption, audience and time, and the tool publishes the video after you say yes. Without a connector, Claude can write the caption and you post the video yourself."
  - q: "Why are my TikToks from Claude private?"
    a: "Either the audience was set to private, or TikTok hasn't audited the tool yet. Apps that haven't passed TikTok's audit can only post videos that the account owner can see. Ask the tool's support which one applies."
  - q: "Is there an official TikTok connector for Claude?"
    a: "TikTok has two, one for ads and one that reads comments, trends and post numbers. As of November 2026, neither could publish videos for you, so posting needs a tool from another company."
  - q: "Can Claude watch TikTok videos?"
    a: "Don't rely on it. Claude doesn't take video files as chat attachments. To get help with a video, paste the transcript or send a few screenshots."
  - q: "Can Claude make TikTok videos?"
    a: "Claude can write the hook, script, shot list and caption. You film it or use a video tool for the rest. Once the video is finished, Claude can schedule it through a connector."
  - q: "Do I need a TikTok business account?"
    a: "It depends on the tool. Profaily connects any TikTok account, personal or business. Check the tool's setup page before you switch account types."
coverImage: "/assets/blog-featured-can-claude-post-to-tiktok.jpg?v=2ca29a1b"
---

Claude can post to TikTok once you connect it to a posting tool that TikTok has reviewed. Claude fills in the caption, the audience and the time, you check them, and the tool sends the video to your account.

Check that review first. If TikTok hasn't audited the tool, your videos can only go out as private, and nobody but you will see them.

We make Profaily, one of these tools, so we benefit if you pick one. The advice here works with any of them, and it's written for founders and small teams posting videos about their own product.

## Which Claude TikTok connector can post? {#which-connector}

Several things are called a "TikTok connector", and two of them come from TikTok itself. Neither posts your videos yet.

| Connector | What it's for | Posts videos? |
|---|---|---|
| TikTok for Business, in Claude's directory | Ad campaigns and ad reports | No, it's for ads |
| TikTok's Social MCP, released November 2026 and added by its address | Comments, mentions, trends and your post numbers | Not yet |
| A posting tool, such as a scheduler | Drafting, scheduling and publishing | Yes |
| An open-source server you run yourself | Depends on the project | Privately, until TikTok audits it |

The details on TikTok's own two come from [Sociality](https://sociality.io/blog/connect-tiktok-to-claude/), which checked TikTok's documentation on November 23, 2026. It found publishing tools listed in the Social MCP, with a note from TikTok that they don't work through it yet.

That could change, so look again before you pay for anything.

## Why do some tools only post privately? {#private}

TikTok has an audit for apps that post videos. Until an app passes, [TikTok's guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines) only let it post videos that the account owner can see.

This catches people who set up a free server from GitHub. The upload works, but nobody else can see the video.

Before you connect a tool, ask its support: "Can you post publicly to TikTok?" Then send one test video and open it from an account that isn't yours.

## Step 1: Connect your account {#step-1}

1. Connect TikTok inside the posting tool. TikTok's own page should open for the sign-in. If the tool asks for your TikTok password, stop.
2. In Claude, open **Plugins**, which is where connectors live. Search for the tool and add it, or add it as a custom connector with the address it gives you.
3. Ask Claude: "Which TikTok account can you post to?"

## Step 2: Put the sound in the video {#step-2}

Put the music or voiceover in the video before you upload it. Don't assume the tool can add a TikTok sound for you.

If you want a trending sound, look for a tool that sends **drafts**. The video lands in your TikTok inbox, and you add the sound and post it in the app. You have to finish each of those posts yourself, so use drafts only when you need the sound.

## Step 3: Tell Claude who can see it, and whether it's an ad {#step-3}

Two TikTok settings are easy to miss.

**The audience.** Say "public" or "everyone" in your message. The choices depend on your account, so a private account won't offer a public post.

**Commercial content.** A video about your own product promotes a business, and TikTok has a setting for that. "Your brand" is for your own product. "Branded content" is for someone else's, such as a paid partnership, and it can't be private.

The setting starts switched off. If your video promotes what you sell, ask Claude to turn it on.

A prompt you can copy, after you've uploaded the video to your tool:

> Schedule launch-demo.mp4 to TikTok on @youraccount for Tuesday at 12:30 PM Eastern. Public, comments on. It promotes my own product, so turn on "Your brand". Caption: [your caption]. Show me the preview first and wait for my yes.

If your video is in Google Drive, Dropbox or OneDrive instead, some tools let you paste a share link in place of the file name.

## Step 4: Check the first one {#step-4}

Read the account, the audience and the time in the preview before you say yes. Claude may also show a permission box for the tool. Choose **Allow once**.

When the video is out, open it on a phone that isn't signed in to your account. If you can't see it, check the audience setting first, then ask the tool's support about TikTok's audit.

Don't repost a video that seems stuck. Our guide to [scheduled posts not posting](/blog/scheduled-posts-not-posting) goes through what to check.

## What limits should you know? {#limits}

- **Posts a day:** typically around 15 per account, and every tool you use shares that number.
- **Length:** 3 minutes works for every account. Some can post 5 or 10 through a tool.
- **Caption:** up to 2,200 characters.
- **Logos:** TikTok tells posting apps not to add their own watermark or logo to your video.

Our [video limits guide](/blog/tiktok-reels-shorts-facebook-video-limits) has the file settings for every platform.

## How to do this in Profaily {#in-profaily}

Profaily posts straight to TikTok, and it's listed in Claude's connector directory. Any TikTok account can connect, personal or business.

Say you run a small app on your own and have a 40-second demo ready.

1. In Profaily, an Admin connects the account. Open **Settings**, then **Brands**, the **···** next to your brand, **General** and **Connect a channel**. Click **Connect** next to TikTok. Our [TikTok setup page](/help/connect-tiktok) shows each screen.
2. In Claude, open **Plugins**, search for **Profaily** and add it.
3. Upload the demo to your Profaily Media Library, or share a Google Drive, Dropbox or OneDrive link with Claude.
4. Send the prompt from Step 3. Claude shows you Profaily's preview.
5. Say yes. The video goes on your Profaily calendar for Tuesday.

Posts go out as public with comments, duets and stitches on, unless you tell Claude otherwise. You can see and change the same settings in Profaily:

![TikTok settings in Profaily: who can see the post, comments, duet and stitch, and the switch to disclose commercial content](/assets/blog/can-claude-post-to-tiktok/tiktok-audience.jpg)

Profaily doesn't add TikTok sounds or send drafts to the app, so the sound has to be in the video. It also has no way for Claude to read or answer your comments.

[Try Profaily free for 14 days](https://app.useprofaily.com/auth/register?utm_source=blog&utm_medium=article&utm_campaign=can-claude-post-to-tiktok "button")

## Frequently asked questions {#faq}

### Can Claude post TikToks for you?

Yes, through a posting tool's connector. Claude sets the caption, audience and time, and the tool publishes the video after you say yes. Without a connector, Claude can write the caption and you post the video yourself.

### Why are my TikToks from Claude private?

Either the audience was set to private, or TikTok hasn't audited the tool yet. Apps that haven't passed TikTok's audit can only post videos that the account owner can see. Ask the tool's support which one applies.

### Is there an official TikTok connector for Claude?

TikTok has two, one for ads and one that reads comments, trends and post numbers. As of November 2026, neither could publish videos for you, so posting needs a tool from another company.

### Can Claude watch TikTok videos?

Don't rely on it. Claude doesn't take video files as chat attachments. To get help with a video, paste the transcript or send a few screenshots.

### Can Claude make TikTok videos?

Claude can write the hook, script, shot list and caption. You film it or use a video tool for the rest. Once the video is finished, Claude can schedule it through a connector.

### Do I need a TikTok business account?

It depends on the tool. Profaily connects any TikTok account, personal or business. Check the tool's setup page before you switch account types.

## Related guides

- [Is it safe to let Claude post to TikTok?](/blog/is-it-safe-to-let-claude-post-to-tiktok)
- [Is it safe to let Claude post to social media from your browser?](/blog/is-it-safe-to-let-claude-post-to-social-media)
- [Can Claude post to social media?](/blog/can-claude-post-to-social-media)
- [Can Claude post to Instagram?](/blog/can-claude-post-to-instagram)
- [Can Claude post to Facebook?](/blog/can-claude-post-to-facebook)
- [Can Claude upload videos to YouTube?](/blog/can-claude-upload-to-youtube)
- [How to post to TikTok, Reels and Shorts at the same time](/blog/post-to-tiktok-reels-shorts-at-the-same-time)
- [Video limits for TikTok, Reels, Shorts and Facebook](/blog/tiktok-reels-shorts-facebook-video-limits)
