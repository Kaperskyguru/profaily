---
category: "Publishing"
title: "How to Post Images to YouTube: Posts, Shorts and the API"
seoTitle: "How to Post Images to YouTube in {year}: Posts, Shorts and the API"
description: "YouTube's API for image posts is still a pilot. Post images to YouTube today as a post in YouTube or as a video made from them."
datePublished: "2026-11-24"
author: "Solomon Eseme"
cta:
  href: "/pricing"
  label: "Start the 14-day trial"
related:
  - "post-to-tiktok-reels-shorts-at-the-same-time"
  - "is-profaily-safe-to-connect-social-media-accounts"
  - "tiktok-reels-shorts-facebook-video-limits"
faq:
  - q: "Can you post pictures on YouTube?"
    a: "Yes. A channel with advanced features turned on can publish an image post of up to 10 images in YouTube. Since April 2026, image posts can also appear in the Shorts feed."
  - q: "Is there a YouTube Community post API?"
    a: "Only for a few. On November 16, 2026, YouTube added a posts resource to the Data API, but during the pilot only select launch partners can use it. YouTube plans general availability in 2027."
  - q: "Can I schedule YouTube Community posts with Buffer or Metricool?"
    a: "No. As of November 24, 2026, Buffer says Community posting isn't available, and Metricool lists Community posts as a YouTube API limitation. You can schedule a post inside YouTube itself."
  - q: "Can I post a carousel to YouTube Shorts?"
    a: "In the YouTube app, yes: an image post of up to 10 images can appear in the Shorts feed. From another tool, the dependable route is a video made from the images, which YouTube treats as a Short when it's vertical or square and up to three minutes long."
  - q: "Does a slideshow video get the same reach as an image post?"
    a: "I haven't measured it, so I can't say. They are different formats: an image post is swiped, and a video plays. Try both on your channel and compare."
  - q: "How long is a video made from images in Profaily?"
    a: "Each image holds for three seconds and slides into the next over half a second, so five images make a 13-second video and ten make 25.5 seconds. A single image makes a five-second still video."
cover: "How to post images to [YouTube]"
coverImage: "/assets/blog-featured-how-to-post-images-to-youtube.jpg?v=6a97e4ab"
coverShot: "yt-images-to-video.jpg"
---

You've got a set of product photos. They go to Instagram as a carousel, to Facebook as a multi-photo post and to TikTok as a photo post. Then you try to add YouTube, and Buffer, Metricool and Publer all say no.

Buffer's help page is blunt about it: [YouTube posts can't be created without a video attached](https://support.buffer.com/article/562-using-youtube-shorts-with-buffer). Metricool lists Community posts under its YouTube limitations. Publer has had a request for them sitting on hold for years, and people there say YouTube was the reason they signed up.

I'm Solomon Eseme, and I built Profaily, a scheduler for TikTok, Instagram, Facebook and YouTube. At MasteringBackend we [publish a short every day](/blog/post-to-tiktok-reels-shorts-at-the-same-time) through it, so I hit this wall myself.

Profaily can't post images to YouTube either. Nobody outside YouTube's pilot can. What we did instead is turn your images into a video, with one button called Convert to video.

A video isn't a swipeable carousel, though, so I'll start with what YouTube lets you do on your own. Everything here was checked on November 24, 2026.

## The rules for pictures on YouTube {#post-pictures}

YouTube's own format is the image post. It shows up on your channel's Posts tab. Buffer, Metricool and Publer still call these Community posts, so you'll see both names below.

This is what [YouTube Help](https://support.google.com/youtube/answer/7124474) says:

| Rule | What YouTube says |
| --- | --- |
| Images per post | Up to 10 |
| File types | JPG, PNG, GIF or WEBP |
| File size | Up to 16 MB each |
| Shape | 1:1 is suggested |
| Scheduling | In YouTube: the arrow next to Post, then Schedule post |
| Who can post | Channels with advanced features turned on; channels set as made for kids can't |
| Daily limit | YouTube limits how many posts a channel can create each day |

Advanced features need some channel history, or an ID or video check. YouTube's [feature eligibility page](https://support.google.com/youtube/answer/9409631) has the details.

Two things changed this year. Since April 2026, image posts can appear in the Shorts feed, and those views count toward your channel's total. You just can't see the views for one image post in that feed, per YouTube's [Shorts help page](https://support.google.com/youtube/answer/10059070).

Then in July, YouTube added music. An image post can carry up to 15 seconds of it, added in the YouTube mobile app.

So if your channel is eligible, posting a carousel inside YouTube works fine. It only gets awkward when you want your scheduler to do it.

## Is there a YouTube Community post API? {#community-post-api}

Yes, since November 16, 2026, but only for the launch partners YouTube has picked.

An API is how one app posts to another for you. Until that date, YouTube's Data API could upload videos and had no way to create a post at all.

YouTube's [API revision history](https://developers.google.com/youtube/v3/revision_history) now lists a `posts` resource. During the pilot it's open only to select launch partners, meaning Google Cloud projects YouTube has approved. Wider access is planned for general availability in 2027.

| Question | Answer from YouTube's docs |
| --- | --- |
| Who can use it? | Select launch partners only, during the pilot |
| What can it post? | A text post, or an image post of 1 to 10 images |
| Can it schedule? | No. [posts.insert](https://developers.google.com/youtube/data/reference/rest/v3/posts/insert) says scheduled posts aren't supported, so a post goes live when it's created |
| When for everyone? | General availability is planned for 2027 |

## What creators and businesses keep asking for {#what-people-ask}

People have wanted to post to YouTube's Community tab from the tool they already use for everything else for years. I went through the feedback boards, GitHub and the automation forums, and the same request keeps turning up.

On Buffer, the suggestion "YouTube: Posts to Community Tab" has 65 votes. It was posted over three years ago and it's still In Review. The person who posted it said connecting YouTube isn't worth much without it, and that Shorts didn't do what they needed.

Publer's request #550 is the angriest one. Users there said YouTube was why they added it to their plan. One person who posts only on YouTube said they'd have to switch tools if Publer couldn't handle posts. Staff replied that there wasn't much they could do, and the newest comment is about two months old.

Over on Postiz, issue #537 was closed as not planned. A contributor found that the only way in was an internal YouTube endpoint that needs your browser's login cookies. I agree with their call. Handing a tool your login cookies is not a safe way to connect an account.

On Make, someone wanted each new video announced on Telegram, Facebook, Instagram, X and the YouTube Community tab. There was no module for the YouTube part. Zapier's answer to the same kind of question was that it isn't currently possible.

And people sell workarounds. There are paid n8n templates that write the Community post for you and leave the publishing to you. There are paid scraper APIs that read posts because the official API had no endpoint for it.

## Two ways to post images to YouTube today {#two-ways}

Ask yourself two things. Does the swipe matter to you, and where does the rest of your posting happen?

### 1. Post it in YouTube yourself

Create a post in YouTube, add up to 10 images, then post it or schedule it. You get the real swipeable format, and music if you add it in the mobile app.

The cost is your time. Every image set gets posted twice: once in your scheduler for the other platforms, and once more in YouTube.

### 2. Turn the images into a video

Any scheduler that supports YouTube can post a video. Uploading videos is the part of YouTube's API that's open to everyone, and it's the route every scheduler uses.

If the video is vertical or square and up to three minutes long, [YouTube treats it as a Short](https://support.google.com/youtube/answer/15424877), its short vertical format that shows in the Shorts feed. People watch your images play instead of swiping through them.

You can make that video in any editor. If your images are already in a Profaily post, it's one button.

## Image post or Short? {#post-or-short}

My rule is simple. If the swipe is the point and you don't mind opening YouTube, make an image post. If you want YouTube on the same schedule as Instagram and TikTok, make a video.

| | YouTube image post | Video made from images |
| --- | --- | --- |
| How viewers see it | Swipe through the images | The images play in order |
| Where it can show | Posts tab and the Shorts feed | The Shorts feed, if YouTube treats it as a Short |
| Music | Up to 15 seconds, added in the YouTube mobile app | Whatever the video has |
| Who can publish it | You, in YouTube | Any tool that uploads videos to YouTube |
| Schedule with your other platforms | No, you schedule it in YouTube | Yes, in any scheduler that posts to YouTube |

I can't tell you which one gets more reach, because I haven't measured it. Post one set both ways and compare the numbers on your own channel.

## How Profaily turns images into a YouTube video {#convert-to-video}

You build the post once, with your images, just like you would for Instagram or TikTok. Then you open YouTube's tab and tap Convert to video.

1. Add your images to a post, turn YouTube on and save the draft. Until you convert, YouTube's tab says "YouTube takes video, not images." and YouTube is skipped for that post. The other platforms still post.
2. Tap Convert to video. The tab says "Making a video from your images…" while it works. Nothing converts on its own, so this button is the only way in.
3. Check the preview. The tab changes to "YouTube gets a video made from these images." and plays the finished video. That's the exact file YouTube receives.
4. Schedule or publish. YouTube gets the video, and the other platforms get your images.

![YouTube's tab in the Profaily composer on a five-image post: "YouTube takes video, not images." next to the Convert to video button](/assets/blog/how-to-post-images-to-youtube/convert-to-video.jpg)

![Five images added to a post, a caption typed, then Convert to video on YouTube's tab, and the finished video playing in the preview](/assets/blog/how-to-post-images-to-youtube/convert-flow.mp4)

A single image becomes a still video that holds for five seconds. With several images, each one holds for three seconds, then slides left into the next over half a second, in the order of your post.

Nothing gets cropped. Each image is fitted inside the frame on a dark background, so a product shot stays whole. If it doesn't fill the frame, you'll see dark space around it.

The shape follows your images. If more of them are wider than tall, you get a 1920×1080 horizontal video. Otherwise, including a tie or square images, you get 1080×1920 vertical.

That matters for Shorts. A horizontal video isn't a Short, so if you want the Shorts feed, use tall or square images. YouTube's tab takes up to 10 images, the same as an image post.

There's no sound, only a silent audio track. This version doesn't add music, text, captions or zoom. If sound matters for a particular set, a video editor is the better route for that one.

To work out the length, take three seconds per image and subtract half a second for each slide. Five images come to 13 seconds, and ten come to 25.5.

Whether it lands as a Short is YouTube's call, not ours. A vertical video from your images fits YouTube's rule for vertical and square videos up to three minutes.

![After converting: "YouTube gets a video made from these images." and the video playing in a Shorts preview, with "The first sentence is used as the YouTube title." under the caption](/assets/blog/how-to-post-images-to-youtube/youtube-video-preview.jpg)

If you add, remove or reorder images after converting, the tab tells you: "Your images changed since the video was made. Convert again to publish the new ones."

Profaily won't publish the old video in that case. YouTube waits until you convert again.

![One image removed after converting: YouTube's tab says "Your images changed since the video was made. Convert again to publish the new ones."](/assets/blog/how-to-post-images-to-youtube/images-changed.jpg)

The upload goes through YouTube's official Data API, the same way all of Profaily's [YouTube publishing](/youtube) works. Profaily has also [passed Google's OAuth verification](/blog/is-profaily-safe-to-connect-social-media-accounts) for YouTube.

## What happens on Instagram, TikTok and Facebook? {#other-platforms}

Nothing changes there. The video is for YouTube only.

| Platform | What it receives |
| --- | --- |
| Instagram | A carousel of your images |
| Facebook | A multi-photo post |
| TikTok | A photo post (photo mode) |
| YouTube | One video made from all the images |

If you split a set with "One per image" or "Add to calendar", the other platforms get one post per image. YouTube still gets a single video of all of them, posted once, with the main caption.

YouTube's title comes from the first sentence of your caption unless you type one, and the composer reminds you under the caption. So write that first sentence to work as a title on its own.

## Try it with images you've already posted {#try-it}

Profaily has a [14-day free trial](/pricing). You need a card to start, and you're not charged until the trial ends. You don't have to move anything over to try it. One image set is enough to see what YouTube would get.

Take a set you've already posted to Instagram and upload it into a new post. Turn YouTube on, save the draft, tap Convert to video and watch the preview before you schedule anything.

## Tips for an image video on YouTube {#tips}

These work whatever tool you make the video in.

Go vertical, because a vertical video up to three minutes long is treated as a Short. Fit your images instead of cropping them, so nothing important gets cut off.

About three seconds per image is what Profaily uses, and it works well. Put your strongest image first.

The images play in the order you set, so order them on purpose. Before-and-after sets and step-by-step sets suit this format best.

Write a first sentence that reads like a title, because Profaily uses it for YouTube. And when the swipe really matters for one set, post that one in YouTube yourself.

*I checked the YouTube rules and tool pages linked here on November 24, 2026. YouTube is changing posts quickly, so check those pages for anything newer.*

## Frequently asked questions {#faq}

### Can you post pictures on YouTube?

Yes. A channel with advanced features turned on can publish an image post of up to 10 images in YouTube. Since April 2026, image posts can also appear in the Shorts feed.

### Is there a YouTube Community post API?

Only for a few. On November 16, 2026, YouTube added a posts resource to the Data API, but during the pilot only select launch partners can use it. YouTube plans general availability in 2027.

### Can I schedule YouTube Community posts with Buffer or Metricool?

No. As of November 24, 2026, Buffer says Community posting isn't available, and Metricool lists Community posts as a YouTube API limitation. You can schedule a post inside YouTube itself.

### Can I post a carousel to YouTube Shorts?

In the YouTube app, yes: an image post of up to 10 images can appear in the Shorts feed. From another tool, the dependable route is a video made from the images, which YouTube treats as a Short when it's vertical or square and up to three minutes long.

### Does a slideshow video get the same reach as an image post?

I haven't measured it, so I can't say. They are different formats: an image post is swiped, and a video plays. Try both on your channel and compare.

### How long is a video made from images in Profaily?

Each image holds for three seconds and slides into the next over half a second, so five images make a 13-second video and ten make 25.5 seconds. A single image makes a five-second still video.
