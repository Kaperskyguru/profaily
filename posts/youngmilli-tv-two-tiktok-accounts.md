---
category: "Publishing"
title: "How Youngmilli TV Posts One Video to Two TikTok Accounts"
seoTitle: "How to Post One Video to Two TikTok Accounts at Once ({year})"
description: "Youngmilli TV runs a main TikTok and a fan page. Here's how one scheduled video now reaches both, why a second account kept signing in as the first, and how to set it up yourself."
datePublished: "2026-12-31"
author: "Solomon Eseme"
sourcesChecked: "December 31, 2026"
cover: "One video, [two TikTok accounts]"
draft: true
sources:
  - href: "https://developers.tiktok.com/doc/login-kit-web"
    label: "TikTok for Developers: Login Kit for Web (read December 31, 2026)"
related:
  - "post-same-video-on-multiple-accounts"
  - "tiktok-reels-shorts-facebook-video-limits"
  - "scheduled-posts-not-posting"
faq:
  - q: "Can you post the same video to two TikTok accounts at once?"
    a: "TikTok's app posts to one account at a time. A scheduling tool that holds both accounts can send one video to each at the same time. In Profaily, both accounts sit in one brand and the video goes to every account that is switched on."
  - q: "Why does connecting my second TikTok account connect the first one again?"
    a: "TikTok's sign-in page uses the account your web browser is signed in to on tiktok.com. Switching accounts in the TikTok phone app does not change it. Sign out on tiktok.com in that browser, or switch to the second account there, then connect again."
  - q: "Can each TikTok account have a different caption?"
    a: "Yes. In Profaily, choose the account from the number on the TikTok icon and write its own caption. The other account keeps the shared caption."
coverImage: "/assets/blog-featured-youngmilli-tv-two-tiktok-accounts.jpg?v=d17b0cfa"
coverShot: "groups-composer.jpg"
---

Youngmilli TV runs two TikTok accounts: **Youngmilli TV**, the main channel, and **Youngmilli TV Fan Page**, a second account for the same audience. The same video often belongs on both.

Until now, that meant doing everything twice in Profaily. Youngmilli TV made a second brand just to hold the fan page, connected one TikTok to each brand, and scheduled every video once per brand. Then came the request: a way to schedule a single video to both accounts without a second brand.

This article is about what we built from that request, and how anyone running two accounts on one platform can use it.

We make Profaily, so we have a stake in this topic. The TikTok sign-in advice below applies to any tool that connects to TikTok.

## Why two accounts on one platform is common {#why}

Two accounts on one platform usually means two audiences, or two kinds of content for the same audience:

- A main channel and a fan page or clips account.
- A brand account and a founder's account.
- One business with a separate account for each city or language.

The video is often the same. What changes is the caption, sometimes the privacy setting, and which account gets it first.

TikTok's own app posts to one account at a time. To reach both, you post, switch accounts, and post again. A scheduler saves the switching, but only if it lets one video go to both accounts.

## What was slowing Youngmilli TV down {#before}

In Profaily, a **brand** is one business or client, with its own accounts, schedule and videos. Before this change, each brand could post a video to only one account per platform. A second TikTok account meant a second brand, so Youngmilli TV had:

- Two brands to switch between.
- Two copies of each video, each scheduled on its own.
- Two queues to check to see what was going out.

It worked, but every video took two rounds of the same steps.

## What changed: one brand, two TikTok accounts {#after}

Now a brand can hold several accounts of the same platform. Youngmilli TV and the fan page sit in one brand, and one video goes to both.

In the composer, the TikTok icon shows a **2**. Hover over it to write one caption for both accounts, or a different caption for one of them:

![The composer with the TikTok icon showing 2 and its list open: All accounts, Northwind TV, and Northwind Fan Page with its own caption](/assets/blog/youngmilli-tv-two-tiktok-accounts/composer-accounts.jpg)

*The screenshots use our demo brand, Northwind Media, with a main TikTok and a fan page.*

When the video is ready, **Publish** or **Schedule** shows TikTok once, with both accounts inside it. Each account has its own switch, so a clip meant only for the fan page goes only there:

![Schedule or publish: the TikTok row lists All accounts, Northwind TV and Northwind Fan Page, each account switched on](/assets/blog/youngmilli-tv-two-tiktok-accounts/publish-accounts.jpg)

The steps for any brand are in our help guide, [Post one video to several accounts](/help/post-to-several-accounts).

## The catch: TikTok signs in the browser's account {#sign-in}

While Youngmilli TV was setting this up, the second account kept coming back as the first one.

Here's why. When a tool asks TikTok to connect an account, TikTok's sign-in page uses whichever account the **web browser** is signed in to on tiktok.com. Switching to the fan page in the TikTok phone app doesn't change what the browser is signed in to. TikTok's [Login Kit documentation](https://developers.tiktok.com/doc/login-kit-web) lists the options a tool can send to that page, and none of them asks which account to use.

So, to connect a second TikTok account:

1. In the browser you use for Profaily, open tiktok.com.
2. Sign out, or switch to the second account there.
3. Go back to Profaily and tap **+** next to TikTok in the brand's settings.
4. Check the account name on TikTok's approval page before you approve.

If TikTok still signs you in as the account the brand already has, Profaily tells you which account came back and adds nothing, so you can switch on tiktok.com and try again.

## Captions and settings per account {#per-account}

Posting the same words to both accounts can look repetitive to followers who see both. Two things help:

- **A different caption for the second account.** Choose the fan page from the number on the TikTok icon and write its own caption. The main account keeps the shared one.
- **Different settings where they differ.** TikTok accounts don't always allow the same privacy choices. Under **All accounts**, Profaily offers only the choices both accounts allow. To use one that only one account has, choose that account and set it there.

Both accounts post at the same time. If one fails, the other still goes out, and the failed one shows why in the queue.

## Set it up for your own accounts {#setup}

1. Open the brand's settings, then **General → Channels**.
2. Next to the platform, tap **+**.
3. Sign in with the second account (on TikTok, switch on tiktok.com first) and approve.
4. In the composer, write one caption, or a different one for each account.
5. Tap **Schedule** or **Publish**, check that each account you want is switched on, and send.

It works the same for a second YouTube channel or Instagram account, and for several Facebook or LinkedIn Pages. Posting to several accounts of one platform is on the Business and Agency plans, and on the free trial.

## Frequently asked questions {#faq}

### Can you post the same video to two TikTok accounts at once?

TikTok's app posts to one account at a time. A scheduling tool that holds both accounts can send one video to each at the same time. In Profaily, both accounts sit in one brand and the video goes to every account that is switched on.

### Why does connecting my second TikTok account connect the first one again?

TikTok's sign-in page uses the account your web browser is signed in to on tiktok.com. Switching accounts in the TikTok phone app does not change it. Sign out on tiktok.com in that browser, or switch to the second account there, then connect again.

### Can each TikTok account have a different caption?

Yes. In Profaily, choose the account from the number on the TikTok icon and write its own caption. The other account keeps the shared caption.
