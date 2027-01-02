---
category: "AI & automation"
title: "Can Claude Upload Videos to YouTube? How to Connect Your Channel"
seoTitle: "Can Claude Upload Videos to YouTube? How to Connect It ({year})"
description: "Yes, with a posting tool connected to your channel. How to connect Claude to YouTube, upload Shorts and videos, and keep the first one unlisted."
datePublished: "2027-01-02"
author: "Solomon Eseme"
sourcesChecked: "January 2, 2027"
cover: "Upload to YouTube [from Claude]"
coverShot: "ch-youtube-composer.jpg"
sources:
  - href: "https://developers.google.com/youtube/data/reference/rest/v3/videos/insert"
    label: "Google for Developers: YouTube video uploads (updated December 3, 2026)"
  - href: "https://support.google.com/youtube/answer/15424877?hl=en"
    label: "YouTube Help: Understand three-minute YouTube Shorts (read January 2, 2027)"
  - href: "https://www.enrichlabs.ai/blog/youtube-mcp"
    label: "Enrich Labs: Connect Claude or ChatGPT to YouTube (updated December 23, 2026)"
related:
  - "is-it-safe-to-let-claude-post-to-social-media"
  - "how-to-schedule-youtube-shorts"
  - "can-claude-post-to-social-media"
faq:
  - q: "Can Claude post YouTube videos for me?"
    a: "Yes, once you connect it to a posting tool that uploads to YouTube. Claude fills in the title, description and time, and the tool uploads the video after you say yes."
  - q: "Can Claude upload YouTube Shorts?"
    a: "Yes. Give it a square or vertical video of three minutes or less, and YouTube will treat it as a Short. You don't need a special setting or a hashtag."
  - q: "Is there an official YouTube connector for Claude?"
    a: "Not that we could find. As of December 2026, the connectors for YouTube came from other companies, so check what each one can do and how it signs you in."
  - q: "Can Claude watch or summarize YouTube videos?"
    a: "It can summarize a video from its transcript, either pasted in or read by a transcript connector. That's a different connector from the kind that uploads to your channel."
  - q: "Can Claude edit or delete my YouTube videos?"
    a: "Some connectors allow it, so read the list of actions first. If you only want to post, choose one that can't delete. Profaily can't edit or delete videos that are already on your channel."
  - q: "Can Claude make YouTube videos?"
    a: "Claude can write the script, title, description and chapter list. You'll need a camera or a video tool for the video itself. When it's ready, Claude can schedule it through a connector."
coverImage: "/assets/blog-featured-can-claude-upload-to-youtube.jpg?v=a7406cd0"
---

Claude can upload videos and Shorts to your YouTube channel once you connect it to a posting tool. Without one, Claude can write the title and description, and you upload the video yourself in YouTube Studio.

Say who can see the video every time you ask. If a tool doesn't send YouTube a visibility setting, [the upload goes public](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert).

We make Profaily, one of these tools, so we benefit if you choose one. The steps work with any of them. They're for founders and small teams who already have videos and want them on YouTube without filling in the same form each time.

## Which YouTube connector can upload? {#which-connector}

Google doesn't offer a YouTube connector for Claude, according to [Enrich Labs](https://www.enrichlabs.ai/blog/youtube-mcp), in a guide updated December 23, 2026. The ones you'll find come from other companies, and many can't upload.

- **Transcript connectors** let Claude read what's said in a video. They're useful for research, but they don't upload.
- **Analytics connectors** read your channel's numbers.
- **Uploading connectors** put videos on your channel. This is the kind you need.

Some uploading connectors can also edit or permanently delete videos. Look at the tool's list of actions before you connect it. If all you want is to post, pick one that can't delete.

## Step 1: Connect your channel {#step-1}

Your Google account needs a channel first. If you've only ever watched YouTube, create one there before you connect.

1. Connect YouTube inside the posting tool. Google's own sign-in page should open. Choose the Google account that owns the channel.
2. If Google asks which channel to use, pick the right one. This happens when one account looks after several.
3. In Claude, open **Plugins**, which is where connectors live. Search for the tool and add it, or add it as a custom connector with the address it gives you.
4. Ask Claude: "Which YouTube channel can you upload to?"

## Step 2: Decide if it's a Short {#step-2}

There's no Shorts switch. YouTube decides from the file: a square or vertical video of three minutes or less [becomes a Short](https://support.google.com/youtube/answer/15424877?hl=en). A wider one is a regular video, even if it's 20 seconds long.

So if Claude says it will "post it as a Short", check that the video is vertical. Claude can't change that from the caption.

## Step 3: Give Claude the YouTube details {#step-3}

YouTube has more fields than the other apps. Put these in your message:

- **Title,** up to 100 characters, with no < or > signs. Use words your customers would search for.
- **Description,** up to 5,000 characters, with your link near the top.
- **Visibility:** public, unlisted or private. Use unlisted the first time.
- **Made for kids:** yes or no, based on who the video is for.
- **The time, with a time zone.**

A prompt you can copy, after you've uploaded the video to your tool:

> Schedule launch-demo.mp4 to my [channel name] YouTube channel for Tuesday at 12:30 PM Eastern. Unlisted, not made for kids. Suggest three titles under 60 characters that say what the video shows, and let me pick. Then write a short description that starts with this link: [your link]. Show me the preview and wait for my yes.

Once you trust the setup, change "Unlisted" to "Public". If your video is in Google Drive, Dropbox or OneDrive instead, some tools let you paste a share link in place of the file name.

On a Short, viewers can't tap links in the description. Show your website in the video as well.

## Step 4: Check the unlisted video {#step-4}

An unlisted video is on YouTube, but only people with the link can open it. That makes it a good first test.

Check the title, the description, the picture shown before it plays, and whether it's in the Shorts player. If it all looks right, change it to public in YouTube Studio.

Claude may show a permission box for the tool before it schedules anything. Choose **Allow once**, so it asks again next time.

## What about thumbnails and music? {#thumbnails}

Custom thumbnails have to be turned on for your channel in YouTube Studio. If a tool says it couldn't set one, look there first.

Use music you have the rights to. Our [video limits guide](/blog/tiktok-reels-shorts-facebook-video-limits) has more on length and music.

## How to do this in Profaily {#in-profaily}

Profaily uploads videos and Shorts to YouTube, and it's listed in Claude's connector directory.

Say you run a small app on your own and have a 40-second vertical demo ready.

1. In Profaily, an Admin connects the channel. Open **Settings**, then **Brands**, the **···** next to your brand, **General** and **Connect a channel**. Click **Connect** next to YouTube. Our [YouTube setup page](/help/connect-youtube) shows each screen.
2. In Claude, open **Plugins**, search for **Profaily** and add it.
3. Upload the demo to your Profaily Media Library, or share a Google Drive, Dropbox or OneDrive link with Claude.
4. Send the prompt from Step 3. Claude shows you Profaily's preview.
5. Pick a title, check the preview, then say yes. The Short goes on your Profaily calendar for Tuesday.

If you don't give a title, Profaily uses the first sentence of your caption. Here's how a vertical video looks in its YouTube preview:

![Profaily's YouTube preview showing a vertical video as a Short, with the title at the bottom](/assets/blog/can-claude-upload-to-youtube/youtube-short-preview.jpg)

Profaily asks Google for permission to upload videos and read your channel details. It can't delete or edit videos that are already on your channel, and it has no way for Claude to read your comments.

[Try Profaily free for 14 days](https://app.useprofaily.com/auth/register?utm_source=blog&utm_medium=article&utm_campaign=can-claude-upload-to-youtube "button")

## Frequently asked questions {#faq}

### Can Claude post YouTube videos for me?

Yes, once you connect it to a posting tool that uploads to YouTube. Claude fills in the title, description and time, and the tool uploads the video after you say yes.

### Can Claude upload YouTube Shorts?

Yes. Give it a square or vertical video of three minutes or less, and YouTube will treat it as a Short. You don't need a special setting or a hashtag.

### Is there an official YouTube connector for Claude?

Not that we could find. As of December 2026, the connectors for YouTube came from other companies, so check what each one can do and how it signs you in.

### Can Claude watch or summarize YouTube videos?

It can summarize a video from its transcript, either pasted in or read by a transcript connector. That's a different connector from the kind that uploads to your channel.

### Can Claude edit or delete my YouTube videos?

Some connectors allow it, so read the list of actions first. If you only want to post, choose one that can't delete. Profaily can't edit or delete videos that are already on your channel.

### Can Claude make YouTube videos?

Claude can write the script, title, description and chapter list. You'll need a camera or a video tool for the video itself. When it's ready, Claude can schedule it through a connector.

## Related guides

- [Is it safe to let Claude post to YouTube?](/blog/is-it-safe-to-let-claude-post-to-youtube)
- [Is it safe to let Claude post to social media from your browser?](/blog/is-it-safe-to-let-claude-post-to-social-media)
- [Can Claude post to social media?](/blog/can-claude-post-to-social-media)
- [Can Claude post to Instagram?](/blog/can-claude-post-to-instagram)
- [Can Claude post to TikTok?](/blog/can-claude-post-to-tiktok)
- [Can Claude post to Facebook?](/blog/can-claude-post-to-facebook)
- [How to schedule YouTube Shorts](/blog/how-to-schedule-youtube-shorts)
- [How to post images to YouTube](/blog/how-to-post-images-to-youtube)
