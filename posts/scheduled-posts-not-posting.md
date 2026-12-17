---
category: "Publishing"
title: "Scheduled Posts Not Posting on Instagram or TikTok? How to Fix It"
description: "Scheduled posts not posting on Instagram, TikTok or Facebook? Check where the post went, match the error to a fix, and stop it from happening again."
datePublished: "2026-12-17"
author: "Solomon Eseme"
sourcesChecked: "December 17, 2026"
cover: "Scheduled posts not posting? [Here's how to fix it]"
coverShot: "partially-published.jpg"
sources:
  - href: "https://developers.tiktok.com/doc/content-posting-api-reference-get-video-status"
    label: "TikTok for Developers: Get post status"
  - href: "https://developers.tiktok.com/doc/content-posting-api-reference-direct-post"
    label: "TikTok for Developers: Direct post error codes"
  - href: "https://ads.tiktok.com/business/en-US/blog/introducing-video-scheduler-now-you-can-plan-tiktoks-in-advance"
    label: "TikTok for Business: Introducing Video Scheduler"
  - href: "https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/error-codes"
    label: "Meta for Developers: Instagram error codes"
  - href: "https://creators.instagram.com/blog/instagram-trial-reels"
    label: "Instagram for Creators: Trial Reels (December 2024)"
  - href: "https://support.google.com/youtube/answer/1270709"
    label: "YouTube Help: Schedule video publish time"
  - href: "https://support.google.com/youtube/answer/2802032?hl=en"
    label: "YouTube Help: Community Guidelines strike basics"
  - href: "https://support.google.com/youtube/answer/10383400?hl=en"
    label: "YouTube Help: Common uploading errors"
  - href: "https://support.buffer.com/article/659-why-arent-my-instagram-posts-sending-automatically"
    label: "Buffer Help Center: Why aren't my Instagram posts sending automatically? (updated November 12, 2026)"
  - href: "https://support.vistasocial.com/hc/en-us/articles/11328353486619-Facebook-Publishing-Errors"
    label: "Vista Social: Troubleshooting Facebook failed post errors"
  - href: "https://help.metricool.com/tiktok-publishing-and-upload-troubleshooting-guide-3ywdt"
    label: "Metricool: TikTok publishing troubleshooting"
  - href: "https://community.adobe.com/bug-reports-328/scheduled-videos-aren-t-being-posted-1469084"
    label: "Adobe Community: Scheduled videos aren't being posted (February 2025)"
  - href: "https://community.adobe.com/questions-329/duplicate-posting-in-tiktok-1222818"
    label: "Adobe Community: Duplicate posting in TikTok (October 2024)"
related:
  - "post-to-tiktok-reels-shorts-at-the-same-time"
  - "tiktok-reels-shorts-facebook-video-limits"
  - "consistent-video-posting-schedule"
faq:
  - q: "Why are my scheduled posts not posting on Instagram?"
    a: "Common causes are a lost connection between Instagram and your scheduling tool, a file or caption Instagram refused, and an account that isn't Business or Creator. Instagram also stops posts from a restricted account until you open the app and finish what it asks for. The exact message in your scheduler tells you which one it is."
  - q: "Why is my scheduled TikTok post not posting?"
    a: "Common causes are a lost connection between TikTok and your scheduling tool, a file or caption TikTok refused, or a daily posting cap. It may also be waiting for you: some tools send the video to your TikTok inbox, and you have to finish the post in the app. Check your inbox, drafts and private videos before you upload it again."
  - q: "Why are my scheduled posts not posting on Facebook?"
    a: "Two common causes are a tool that lost its permission to post to the Page, and Facebook asking the Page owner to confirm their identity. Reconnect the Page with full control and accept every permission, and check the account status in Facebook. Look at the Page first, because Facebook sometimes publishes a video even when the tool shows an error."
  - q: "Why are my scheduled posts not posting with music?"
    a: "Scheduling tools can't add songs from Instagram's own library, so the post either goes out without the song or comes to your phone as a reminder to finish by hand. Put music you have the rights to in the video file before you schedule it. If you need the in-app song, post that one from the app."
  - q: "Why did my scheduled post disappear?"
    a: "Check your profile first, because a post leaves the scheduled list once it's published. If it isn't there, look in your drafts, and look in the same app or tool you scheduled it from, signed in to the same account. If you still can't find it, ask whether someone on your team moved or deleted it before you schedule it again."
  - q: "Why does my post still say Scheduled after the time has passed?"
    a: "The tool either hasn't sent it yet or never heard back from the platform. Wait 15 minutes, look on the platform itself, then refresh the tool. If the video isn't there, cancel the stuck copy before you post by hand, because a stuck post can still go out later."
  - q: "Will my video post twice if I retry it?"
    a: "It can. A tool can show an error even though the platform accepted the video, for example when the platform's reply gets lost. Look on the platform first, and retry only the platform where the video is missing."
coverImage: "/assets/blog-featured-scheduled-posts-not-posting.jpg?v=fae0c265"
---

If your scheduled posts are not posting on Instagram, TikTok, Facebook or YouTube, look for the video on the platform before you touch anything. Then read the error message, fix that one cause, and retry only the platform that's missing. The check takes a few minutes, and so do most fixes. A daily limit means waiting 24 hours.

We make Profaily, a video publishing tool, so we have a stake in this topic. The steps below work with any scheduler, including the platforms' own.

The order matters because a video marked "failed" can still be live, and uploading it again gives you two copies. Schedulers can cause duplicates too. One Adobe Express user found ["2 posts with 2 different links"](https://community.adobe.com/questions-329/duplicate-posting-in-tiktok-1222818) on TikTok after scheduling a video once.

This guide is for business owners, social media managers and agencies who schedule videos to more than one app. It doesn't cover videos that went out and got few views.

[Download the free failed post log (CSV)](/assets/blog/scheduled-posts-not-posting/failed-post-log.csv)

## Step 1: Check whether the video is already live {#step-1}

Open each platform and look for the video there, signed in to the account it was meant for. Your scheduler only knows what the platform told it.

| Platform | Where to look | What can fool you |
|---|---|---|
| TikTok | Your profile, the private videos tab, drafts and your inbox | The video is still in review, or it's waiting for you to finish it |
| Instagram | The Reels tab on your profile, then scheduled content | It went out as a trial Reel, which is shown to non-followers first and sits next to your drafts |
| YouTube | YouTube Studio, then Content, then the Visibility column | It uploaded, but it's still private |
| Facebook | The Reels tab on your Page, then the content list in Meta Business Suite | It's live even though the tool showed an error |

TikTok can take the longest to show up. Its [developer docs](https://developers.tiktok.com/doc/content-posting-api-reference-get-video-status) say a tool gets the public video's ID only after the post has passed TikTok's moderation. So a tool can say "posted" while you still can't find the video.

If the video is in your TikTok inbox, tap the notification and finish the post there. If it's live but private, change who can see it in the app. Don't upload it again in either case.

Check that you're looking at the right account, too. If you run several brands, a video that's "missing" may have gone to another one.

Wait about 15 minutes after the scheduled time before you call it missing. If your tool says TikTok has the video, give it an hour. Those are our own rules of thumb, because the platform pages we read don't promise a time.

If TikTok still shows nothing after an hour, ask your tool's support what happened before you upload a second copy.

## Step 2: Copy the exact error message {#step-2}

Open the failed post in your scheduler and copy the message word for word before you change anything. Retrying or deleting the post can wipe it.

Note which platform it belongs to. A video sent to four apps can fail on one for a reason that has nothing to do with the other three.

If there's no message and the post still says Scheduled, the tool itself is probably stuck. Try these in order:

1. Check the time and time zone on the post. A video set for 12:30 PM PT goes out at 3:30 PM ET.
2. Refresh the page, then look at the tool's status page for an outage.
3. Reconnect the account in your tool's settings, even if it looks fine. The stuck video may go out as soon as you do, so cancel it first if you no longer want it.

Reconnecting solved it for [one person whose videos stayed on "scheduled"](https://community.adobe.com/bug-reports-328/scheduled-videos-aren-t-being-posted-1469084) after their time had passed. They never got a failure email, so don't assume you will.

## Step 3: Match the message to a fix {#step-3}

Nearly every message falls into one of eight groups, and the group tells you whether a retry will help. The wording changes from tool to tool, so look for the closest match.

| What the message says | What happened | What to do |
|---|---|---|
| Token expired, reconnect, no permission | The tool lost access to the account | Reconnect and accept every permission. Some tools then send the video on their own, so check before you retry |
| Format not supported, processing failed, wrong frame rate | The platform refused the file | Export a new MP4 with H.264 video and AAC audio, then retry |
| Caption too long, too many tags | The platform refused the text | Shorten that platform's caption, then retry |
| Server error, timeout, try again later | A temporary problem | Check the platform again, wait a few minutes, then retry once |
| Daily limit, too many posts | The account or your tool hit a cap | Wait 24 hours. On TikTok, you can also post from the app |
| Can only post to private accounts | TikTok hasn't approved your tool for public posts | Post from the TikTok app, and ask the tool's support |
| Reminder sent, finish in the app, music not supported | The tool can't publish this one by itself, often because of music or tags | Open the notification on your phone and post it there, or take the music off and schedule it again |
| Spam, restricted, banned, confirm your identity | The platform stopped the account or the video | Don't retry. Open the app and follow what it asks |

A few of these have details worth knowing. We read the platforms' pages on December 17, 2026.

- **TikTok spam messages.** TikTok's docs tell tools [not to retry](https://developers.tiktok.com/doc/content-posting-api-reference-get-video-status) a video it judged risky. If the message is about too many posts through a tool in 24 hours, they suggest posting from the TikTok app.
- **Instagram captions.** The [limits for tools](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/error-codes) are 2,200 characters, 30 hashtags and 20 @mentions.
- **Instagram music and account type.** Buffer's help page says Instagram doesn't let tools [publish posts or Stories with its music automatically](https://support.buffer.com/article/659-why-arent-my-instagram-posts-sending-automatically), and that automatic posting needs a Business or Creator account. Those posts come to your phone as a reminder instead.
- **Instagram restrictions.** Sign in to the Instagram app and complete the action it asks for. Nothing you change in the scheduler will help until that's done.
- **YouTube strikes.** A first strike blocks uploads for a week, and [scheduled videos go private](https://support.google.com/youtube/answer/2802032?hl=en) for that time. You have to schedule them again yourself.
- **YouTube's daily limit.** It [counts uploads from every device and tool](https://support.google.com/youtube/answer/10383400?hl=en) together. You can upload again after 24 hours.
- **Facebook errors to double-check.** Vista Social's help page says to check the Page after ["Unsupported request" or "Unable to parse response"](https://support.vistasocial.com/hc/en-us/articles/11328353486619-Facebook-Publishing-Errors), because Facebook sometimes publishes the video anyway.

If the file was refused, compare it with the [current length, size and format limits](/blog/tiktok-reels-shorts-facebook-video-limits) before you export again.

## Step 4: Retry only the platform that's missing {#step-4}

Use your tool's retry on the failed platform and leave the others alone. Starting the whole post again sends a second copy to every app where the first one worked.

If your tool has no retry for a single platform, duplicate the post, switch off the platforms that already have the video, and send that. Mark the failed original so nobody retries it later. Before you delete it, check that your tool won't delete the live copies along with it.

Retry once. If the same message comes back, go back to Step 3.

If two copies are already live, keep the one with more views and comments and delete the other.

## Step 5: If you post by hand, cancel the stuck copy first {#step-5}

Cancel the stuck post before you upload the video yourself. If your tool lets you, cancel only the platform that's stuck. A post that's paused or still marked Scheduled can go out later, for instance when someone reconnects the account. Then you have a duplicate.

Posting by hand makes sense when the time matters and the cause will take a while to fix, such as a lost login that only your client can restore. Use the original file, not a copy saved out of another app, because that one may carry a watermark.

TikTok's own web scheduler is a special case. TikTok says you [can't edit the video, caption or time](https://ads.tiktok.com/business/en-US/blog/introducing-video-scheduler-now-you-can-plan-tiktoks-in-advance) once it's scheduled, so you delete it and upload it again.

## Step 6: Decide whether the video still goes out today {#step-6}

A late video is fine most of the time. Ask what the video depends on:

- **Nothing:** a tip, a behind-the-scenes clip or a product video can go out as soon as it's fixed. If another video is due within an hour or two, use the next free slot instead.
- **A date or event:** post it now if the event is still ahead. Read the caption first, because "tonight" may be wrong by now.
- **Something that's over:** don't post it. Save the footage and write a new caption for another day.

Leave the other platforms as they are. A few hours' difference between apps is fine.

If you run the account for a client, tell them before they notice. If the caption or date changes, get a new yes first. Our guide to [client approval on videos](/blog/how-to-get-client-approval-on-videos-before-they-post) covers that.

Here's a message you can copy:

> **Message to a client:** Today's 12:30 PM ET video is live on Instagram, Facebook and YouTube. It isn't on TikTok yet, because our scheduling tool lost its connection to your account. Could you sign in here when you have a minute: [reconnect link]? Once that's done, I'll get it posted and send you the link.

## Step 7: Log it, and stop the next one {#step-7}

Write one row in a log each time a post fails. After a few weeks you'll see whether it's always the same account, the same kind of file or the same tool.

These habits catch problems early:

- Check every account connection once a week, and again after anyone changes a password or leaves the team.
- Send failure alerts to one named person who can fix the problem.
- Look at each platform 15 minutes after an important post.
- Export every video with the same saved preset, and plan your week with [fixed posting times](/blog/consistent-video-posting-schedule) so a gap is easy to spot.
- Post a test video after you connect a new account, and check that strangers can see it.

## Worked example: one video, four apps, two problems {#example}

Say you run social media for a coffee shop in Denver. Tuesday's latte art video was due at 12:30 PM MT on all four apps. At 12:50 PM, Instagram and Facebook are live, and the scheduler shows errors for TikTok and YouTube.

You look on YouTube first. The Short is there and public, so the tool's "network error" was only about the reply. You turn YouTube off for that post in the scheduler, so nobody retries it and makes a second copy.

TikTok is missing. You check the profile, the private videos and the inbox, and it isn't there. The message says the token expired, and your client changed the password on Monday. Once they sign in again, you retry TikTok alone, and the video is up by 1:15 PM.

You add two rows to the log, and "check connections after a password change" goes on the Monday list.

## How to do this in Profaily {#in-profaily}

In Profaily, you see all four platforms for a video in one window, and you retry only the one that failed.

1. Open the email we send when a video fails. It names each platform and the reason. If you've turned email alerts off, look in your Inbox in the app.
2. Open the video. It sits under **Drafts** with a red mark on the platform that failed.
3. Tap **Publish** at the top. Each platform says **Published** or **Not published**, with the reason under it. Use **View video** to check the ones that went out. TikTok's link appears once TikTok has reviewed the video.
4. Look on the platform that failed. If the video is live there after all, tap **Disable** so it isn't sent again.
5. If it's missing, fix the cause. **Edit video** opens that platform's text, and the arrow next to the platform opens its settings.
6. Tap **Try again**. Only that platform is sent. You need to be a Producer or an Admin to do this.

If the platform refused the file itself, add the new export as a new video and switch on only that platform.

![Profaily's Partially published window for a demo video: Facebook, Instagram and TikTok are Published, YouTube is Not published because the channel hit its daily upload limit, with Try again, Edit video and Disable buttons](/assets/blog/scheduled-posts-not-posting/partially-published.jpg)

The screenshot is a demo account. YouTube hit its daily upload limit here, so you'd come back after 24 hours and then tap **Try again**. Smart Repost is for sharing a video again months later, so leave it alone here.

When a platform has a temporary problem, we retry on our own.

A lost connection works differently. We email you to reconnect the account, and the video waits. Once an Admin reconnects it, the video goes out right away, even if its time has passed. So don't also post that one by hand while it's waiting.

## What this won't fix {#limits}

No scheduler can get a video past a strike, a ban or a spam decision. Use the appeal option in the platform's own app.

We couldn't open Facebook's own help pages for this guide, so the Facebook details come from Vista Social's help center. Button names in Meta Business Suite may differ from what you see.

## The free failed post log {#log}

[Download the failed post log (CSV)](/assets/blog/scheduled-posts-not-posting/failed-post-log.csv). It opens in Google Sheets, Excel or Numbers.

It has a column for each thing you check above: where you looked, the exact message, the cause, what you did, whether you canceled the stuck copy, and how to stop it next time. The four filled rows are examples, so replace them with your own.

## Frequently asked questions {#faq}

### Why are my scheduled posts not posting on Instagram?

Common causes are a lost connection between Instagram and your scheduling tool, a file or caption Instagram refused, and an account that isn't Business or Creator. Instagram also stops posts from a restricted account until you open the app and finish what it asks for. The exact message in your scheduler tells you which one it is.

### Why is my scheduled TikTok post not posting?

Common causes are a lost connection between TikTok and your scheduling tool, a file or caption TikTok refused, or a daily posting cap. It may also be waiting for you: some tools send the video to your TikTok inbox, and you have to finish the post in the app. Check your inbox, drafts and private videos before you upload it again.

### Why are my scheduled posts not posting on Facebook?

Two common causes are a tool that lost its permission to post to the Page, and Facebook asking the Page owner to confirm their identity. Reconnect the Page with full control and accept every permission, and check the account status in Facebook. Look at the Page first, because Facebook sometimes publishes a video even when the tool shows an error.

### Why are my scheduled posts not posting with music?

Scheduling tools can't add songs from Instagram's own library, so the post either goes out without the song or comes to your phone as a reminder to finish by hand. Put music you have the rights to in the video file before you schedule it. If you need the in-app song, post that one from the app.

### Why did my scheduled post disappear?

Check your profile first, because a post leaves the scheduled list once it's published. If it isn't there, look in your drafts, and look in the same app or tool you scheduled it from, signed in to the same account. If you still can't find it, ask whether someone on your team moved or deleted it before you schedule it again.

### Why does my post still say Scheduled after the time has passed?

The tool either hasn't sent it yet or never heard back from the platform. Wait 15 minutes, look on the platform itself, then refresh the tool. If the video isn't there, cancel the stuck copy before you post by hand, because a stuck post can still go out later.

### Will my video post twice if I retry it?

It can. A tool can show an error even though the platform accepted the video, for example when the platform's reply gets lost. Look on the platform first, and retry only the platform where the video is missing.

## Related guides

- [How to post one video to TikTok, Reels and Shorts at the same time](/blog/post-to-tiktok-reels-shorts-at-the-same-time)
- [TikTok, Reels, Shorts and Facebook video limits](/blog/tiktok-reels-shorts-facebook-video-limits)
- [How to keep a consistent video posting schedule](/blog/consistent-video-posting-schedule)
- [Reel planner: how to plan a month of Reels](/blog/reel-planner)
- [How to get client approval on videos before they post](/blog/how-to-get-client-approval-on-videos-before-they-post)
