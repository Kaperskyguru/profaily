---
category: "Platform rules"
title: "TikTok, Reels, Shorts and Facebook Video Limits"
seoTitle: "TikTok, Reels and Shorts Video Length and Size Limits ({year})"
description: "How long and how big a video can be on TikTok, Instagram Reels, YouTube Shorts and Facebook, by app and by scheduling tool, plus one export that fits all four."
datePublished: "2027-01-01"
author: "Solomon Eseme"
sourcesChecked: "January 1, 2027"
cover: "One export that fits [TikTok, Reels and Shorts]"
coverShot: "ch-tiktok-composer.jpg"
sources:
  - href: "https://developers.tiktok.com/doc/content-posting-api-media-requirements"
    label: "TikTok for Developers: Content Posting API media requirements (updated December 15, 2026)"
  - href: "https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media/"
    label: "Meta for Developers: IG User Media reference, reel specifications"
  - href: "https://about.instagram.com/features/reels"
    label: "About Instagram: Reels"
  - href: "https://support.google.com/youtube/answer/15424877"
    label: "YouTube Help: Understand three-minute YouTube Shorts"
  - href: "https://developers.facebook.com/documentation/video-api/guides/reels-publishing"
    label: "Meta for Developers: Reels Publishing API"
related:
  - "post-to-tiktok-reels-shorts-at-the-same-time"
  - "how-many-posts-can-you-schedule"
  - "scheduled-posts-not-posting"
faq:
  - q: "What is the best video size for TikTok, Reels and Shorts?"
    a: "1080 by 1920 pixels, which is 9:16 vertical. All four platforms accept it, and Meta's developer pages recommend 9:16 for both Instagram and Facebook Reels."
  - q: "How long can a TikTok video be?"
    a: "It depends on the account. TikTok's developer page says every creator can post 3-minute videos through a scheduling tool, and some can post 5 or 10 minutes. The app may offer your account a different length, so check it there."
  - q: "How long can an Instagram Reel be?"
    a: "Up to 20 minutes in the Instagram app and up to 15 minutes through a scheduling tool. Reels longer than 3 minutes aren't recommended to new audiences, so stay under 3 minutes if you want to reach people who don't follow you."
  - q: "How long can a YouTube Short be?"
    a: "Up to three minutes, as long as the video is square or vertical. That has applied to most channels since October 15, 2024. A Short over one minute with an active Content ID claim is blocked worldwide until the claim is resolved."
  - q: "Can a Facebook Reel be longer than 90 seconds?"
    a: "Yes, when you post it in the Facebook app, which dropped its length limit in 2025. Reels posted through Meta's Reels API must be 3 to 90 seconds. Some scheduling tools post longer clips to your Page as a regular video instead."
  - q: "What is the file size limit for Reels?"
    a: "300 MB when a scheduling tool posts to Instagram. A 90-second video at 10 Mbps is about 113 MB, so most short clips fit. A three-minute video fits if its bitrate stays at about 13 Mbps or less."
coverImage: "/assets/blog-featured-tiktok-reels-shorts-facebook-video-limits.jpg?v=aacd44e5"
---

Export your video at 1080 by 1920, keep it under 90 seconds and under 300 MB, and it fits TikTok, Instagram Reels, YouTube Shorts and Facebook Reels, whether you post by hand or with a scheduling tool.

If it has to be longer, three minutes is the next safe line. It works in all four apps, and past it Instagram stops recommending your Reel to new people.

We make Profaily, a video scheduler, so we have a stake in this topic. The limits below come from the platforms' own pages and apply whatever you use to post. We checked them on January 1, 2027.

[Download the free video limits cheat sheet (CSV)](/assets/blog/tiktok-reels-shorts-facebook-video-limits/video-limits-cheat-sheet.csv)

## What are the video limits on each platform? {#limits}

The limit often depends on how you post. An app and a scheduling tool can have different rules for the same platform.

| Platform | In the app | Through a scheduling tool | Largest file |
|---|---|---|---|
| TikTok | Depends on your account | 3 minutes for everyone, 5 or 10 for some | 4 GB by tool |
| Instagram Reels | 20 minutes | 3 seconds to 15 minutes | 300 MB by tool |
| YouTube Shorts | 3 minutes | 3 minutes | 256 GB |
| Facebook Reels | No set limit | 3 to 90 seconds | Not listed |

Two lines matter more than the maximums. Instagram doesn't recommend Reels over 3 minutes to new audiences. YouTube blocks a Short over 1 minute if it has an active copyright claim.

## What export settings work for all four? {#one-export}

Each of these is here because at least one platform needs it.

- **Frame:** 9:16 vertical, 1080 by 1920.
- **File:** MP4 with H.264 video and AAC audio.
- **Frame rate:** 30 frames per second. TikTok and Instagram take 23 to 60, and Facebook Reels takes 24 to 60.
- **Length:** under 90 seconds for everywhere at once, or under 3 minutes by hand.
- **Size:** under 300 MB.

File size catches people with longer clips. At 10 Mbps, a 90-second video is about 113 MB. A three-minute video stays under 300 MB only if its bitrate is about 13 Mbps or less.

Slow motion is the other common problem. A clip exported at 120 frames per second is outside the range on TikTok, Instagram and Facebook Reels. Export it again at 30.

## How long can a TikTok video be? {#tiktok}

Every account can post 3-minute videos through a scheduling tool, and some can post 5 or 10 minutes. TikTok sets this per account, and a good tool asks TikTok for yours before it posts.

TikTok's developer page also asks for MP4, MOV or WebM, 23 to 60 frames per second, and a file of 4 GB or less. Each side of the picture has to be between 360 and 4,096 pixels.

We couldn't find a TikTok page with one length limit for the app itself. Open the upload screen on your own account to see what it offers.

## How long can an Instagram Reel be? {#instagram}

Up to 20 minutes in the app, and 3 seconds to 15 minutes through a scheduling tool.

The number to plan around is 3 minutes. Instagram says longer Reels won't be recommended to new audiences. Your followers can still see them.

Scheduling tools also have a 300 MB limit. Captions can hold 2,200 characters, 30 hashtags and 20 mentions.

## How long can a YouTube Short be? {#youtube}

Up to three minutes. Since October 15, 2024, most channels' square or vertical videos of that length count as Shorts. A horizontal video stays a regular video, however short it is.

Watch the music. YouTube blocks a Short worldwide if it's over one minute and has an active Content ID claim. Songs from YouTube's Shorts library have their own limits, often 90 seconds and sometimes 60 or 30.

If you aren't sure you have the rights to a song or clip, keep the Short under a minute. You can also remove the claimed part, or dispute the claim if it's wrong.

Titles can be 100 characters and descriptions 5,000.

## How long can a Facebook Reel be? {#facebook}

In the Facebook app there's no set limit. Meta removed it in 2025, when it began sharing new videos as Reels.

Meta's Reels API, which scheduling tools use, still takes only 3 to 90 seconds. It also allows 30 Reels per Page in 24 hours.

This is why a two-minute video can post by hand and fail from a scheduler. Some tools avoid that by sending longer clips to your Page as a regular video. Ask yours which one it does.

## What should you do when a video is too long? {#too-long}

Start with where the video has to go, then pick the smallest change that works.

1. **Only Facebook is the problem.** Post that one by hand in the Facebook app, and schedule the rest.
2. **It's over 3 minutes.** Split it into two parts, each with its own opening line.
3. **It's too big, not too long.** Export again at a lower bitrate. 8 to 10 Mbps is usually enough for 1080 by 1920.
4. **It was blocked for a claim.** Trim it to under a minute, or replace the music.

## How to do this in Profaily {#in-profaily}

Profaily checks your video against each platform you picked before you schedule it.

1. Create a post and add your video.
2. Turn on the channels you want.
3. Open the schedule window. Each channel shows **Ready**, or tells you what to fix.

![Profaily's Send for review window: the time set to tomorrow at 12:30pm in New York time, with TikTok, Instagram, YouTube and Facebook each marked Ready](/assets/blog/tiktok-reels-shorts-facebook-video-limits/ready-checks.jpg)

If the frame rate is outside TikTok's range, you can convert the video for TikTok from the same screen. On Facebook, a video longer than 90 seconds goes to your Page as a regular video instead of a Reel.

The screenshot shows a demo brand.

## FAQ {#faq}

### What is the best video size for TikTok, Reels and Shorts?

1080 by 1920 pixels, which is 9:16 vertical. All four platforms accept it, and Meta's developer pages recommend 9:16 for both Instagram and Facebook Reels.

### How long can a TikTok video be?

It depends on the account. TikTok's developer page says every creator can post 3-minute videos through a scheduling tool, and some can post 5 or 10 minutes. The app may offer your account a different length, so check it there.

### How long can an Instagram Reel be?

Up to 20 minutes in the Instagram app and up to 15 minutes through a scheduling tool. Reels longer than 3 minutes aren't recommended to new audiences, so stay under 3 minutes if you want to reach people who don't follow you.

### How long can a YouTube Short be?

Up to three minutes, as long as the video is square or vertical. That has applied to most channels since October 15, 2024. A Short over one minute with an active Content ID claim is blocked worldwide until the claim is resolved.

### Can a Facebook Reel be longer than 90 seconds?

Yes, when you post it in the Facebook app, which dropped its length limit in 2025. Reels posted through Meta's Reels API must be 3 to 90 seconds. Some scheduling tools post longer clips to your Page as a regular video instead.

### What is the file size limit for Reels?

300 MB when a scheduling tool posts to Instagram. A 90-second video at 10 Mbps is about 113 MB, so most short clips fit. A three-minute video fits if its bitrate stays at about 13 Mbps or less.

## Related guides {#related}

- [The full short-form video publishing workflow](/blog/short-form-video-publishing-workflow)
- [Post to TikTok, Reels and Shorts at the same time](/blog/post-to-tiktok-reels-shorts-at-the-same-time)
- [How many posts you can schedule on each platform](/blog/how-many-posts-can-you-schedule)
- [What to do when a scheduled post doesn't go out](/blog/scheduled-posts-not-posting)
- [Schedule Instagram Reels from your computer](/blog/schedule-instagram-reels-from-desktop)
- [How to schedule YouTube Shorts](/blog/how-to-schedule-youtube-shorts)
