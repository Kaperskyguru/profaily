---
category: "AI & automation"
title: "Can Claude Post to Facebook? Pages, Profiles, Groups and Marketplace"
seoTitle: "Can Claude Post to Facebook? Pages, Groups, Profiles ({year})"
description: "Yes, to a Facebook Page through a posting tool, but not to profiles or groups. How to connect Claude to your Page, post Reels and avoid risky tools."
datePublished: "2027-01-02"
author: "Solomon Eseme"
sourcesChecked: "January 2, 2027"
cover: "Post to Facebook [from Claude]"
coverShot: "ch-facebook-composer.jpg"
sources:
  - href: "https://developers.facebook.com/documentation/video-api/guides/reels-publishing"
    label: "Meta for Developers: Publishing Reels to Facebook Pages (updated July 30, 2026)"
  - href: "https://developers.facebook.com/documentation/mcp"
    label: "Meta for Developers: Connect AI agents to Meta with MCP (updated November 12, 2026)"
  - href: "https://www.enrichlabs.ai/blog/facebook-mcp"
    label: "Enrich Labs: Connect Claude or ChatGPT to a Facebook Page (updated December 23, 2026)"
related:
  - "is-it-safe-to-let-claude-post-to-social-media"
  - "post-reels-on-facebook-page"
  - "instagram-reels-not-sharing-to-facebook"
faq:
  - q: "Can Claude post on Facebook for me?"
    a: "Yes, to a Facebook Page, once you connect it to a posting tool. Claude prepares the post and the tool publishes it after you say yes. It can't do this for your personal profile."
  - q: "Can Claude post to Facebook groups?"
    a: "Not through an approved tool. Facebook removed group posting for outside apps in April 2024. Claude can write the post, and you paste it into the group."
  - q: "Can Claude post to Facebook Marketplace?"
    a: "Not through an approved tool. The ones Enrich Labs found were unofficial, and the best-known one reads your browser's login cookies. Ask Claude to write the listing, then post it yourself."
  - q: "Can Claude run Facebook ads?"
    a: "Yes, with Meta's own ads connector. It's separate from posting to your Page, so you may end up using two connectors. Ads spend real money, so check every change before you approve it."
  - q: "Can Claude reply to Facebook comments and messages?"
    a: "Only with a connector built for it. Messages from strangers can contain instructions meant to trick Claude, so have it draft replies for you to send."
  - q: "Is it safe to connect Claude to Facebook?"
    a: "It's safer if you sign in on Facebook's own page and share only the Pages you need. Avoid any tool that asks for your Facebook password or your browser cookies."
coverImage: "/assets/blog-featured-can-claude-post-to-facebook.jpg?v=811084fb"
---

Claude can post to a Facebook Page if you connect it to a posting tool. It can't post to your personal profile or to a group through an approved tool, because Facebook only lets outside apps publish to Pages.

You need a Page first. Then you connect the Page to the tool, connect the tool to Claude, and check each post before it goes out.

We make Profaily, one of these tools, so we benefit if you choose one. The steps work with any of them. They're for founders and small teams who want their videos on a Page without opening Facebook every day.

## Where on Facebook can Claude post? {#where}

| Place | Can Claude post there? |
|---|---|
| Your Facebook Page | Yes, through a posting tool |
| Your personal profile | No. Facebook closed this to apps in 2018 |
| A group | No. Facebook removed it for apps in April 2024 |
| Marketplace | Not through an approved tool |
| Ads | Yes, with Meta's own ads connector |

The profile, group and Marketplace rows come from [Enrich Labs](https://www.enrichlabs.ai/blog/facebook-mcp), updated December 23, 2026.

Be careful with Marketplace. Enrich Labs found only unofficial tools for it. The best-known one reads the login cookies in your Chrome browser, and its own notes say it breaks Facebook's terms.

For a profile or a group, ask Claude to write the post and paste it in yourself.

## Is there an official Facebook connector for Claude? {#official}

Yes, but not for posting to your Page. Meta lists [three connectors of its own](https://developers.facebook.com/documentation/mcp): one for ads, one for developers who build apps, and one for WhatsApp Business.

Meta doesn't describe any of the three as posting to Pages. For that you need a tool from another company.

## Step 1: Check your role on the Page {#step-1}

You need permission to create content on the Page. If you made the Page, you should have it. If a client or a partner owns it, ask them to give you access before you start.

If you don't have a Page yet, create one from your Facebook profile. It can carry your business name, and your personal profile stays separate.

## Step 2: Connect the Page, then Claude {#step-2}

1. In the posting tool, connect Facebook. Facebook's own page opens and asks which Pages to share. Pick only the ones you want to post to.
2. In Claude, open **Plugins**, which is where connectors live. Search for the tool and add it, or add it as a custom connector with the address it gives you.
3. Ask Claude: "Which Facebook Pages can you post to?"

Leave the permissions switched on when Facebook shows them. The tool needs them to list your Pages and publish to them.

## Step 3: Keep Reels to 90 seconds {#step-3}

[Meta's rules for posting tools](https://developers.facebook.com/documentation/video-api/guides/reels-publishing) allow Reels from 3 to 90 seconds. You can post longer ones by hand in the Facebook app, so a video that works there can be refused from a tool.

If yours is longer, you have three choices:

- Trim it to 90 seconds.
- Let the tool post it as a regular Page video. Not every tool can, and Profaily does.
- Upload that one yourself in the app.

Vertical video, 9:16, is the shape to use for a Reel.

## Step 4: Write for the people who follow your Page {#step-4}

The people who follow your Page may not be the ones who follow you on TikTok. Ask Claude for a Facebook version instead of reusing the same text everywhere.

A prompt you can copy, after you've uploaded the video to your tool:

> Schedule launch-demo.mp4 as a Reel on my [Page name] Facebook Page for Tuesday at 12:30 PM Eastern. Write a Facebook caption of two or three sentences that says who it's for, and end with this link: [your link]. Show me the preview first and wait for my yes.

If your video is in Google Drive, Dropbox or OneDrive instead, some tools let you paste a share link in place of the file name.

Check the Page name in the preview. It's easy to post to the wrong one when you manage several.

Claude may also show a permission box for the tool. Choose **Allow once**, so it asks again next time.

## How many Reels can you post a day? {#limits}

Up to 30 in any 24 hours for each Page through posting tools.

If you post the same video to Instagram and Facebook from one tool, turn off Instagram's own sharing to Facebook, so the Reel doesn't go to your Page twice.

## How to do this in Profaily {#in-profaily}

Profaily posts videos, photos and text to Facebook Pages, and it's listed in Claude's connector directory.

Say you run a small app on your own and have a 40-second demo ready.

1. In Profaily, an Admin connects the Page. Open **Settings**, then **Brands**, the **···** next to your brand, **General** and **Connect a channel**. Click **Connect** next to Facebook and choose your Page. Our [Facebook setup page](/help/connect-facebook) covers each step.
2. In Claude, open **Plugins**, search for **Profaily** and add it.
3. Upload the demo to your Profaily Media Library, or share a Google Drive, Dropbox or OneDrive link with Claude.
4. Send the prompt from Step 4. Claude shows you Profaily's preview.
5. Say yes. The Reel goes on your Profaily calendar for Tuesday.

The first sentence of your caption becomes the Reel's title, so make it say what the video is about. You can check it in Profaily's Facebook tab:

![The Facebook tab in Profaily with a caption, a Reel preview and the note that the first sentence is used as the Facebook Reels title](/assets/blog/can-claude-post-to-facebook/facebook-reel-tab.jpg)

A landscape or vertical video up to 90 seconds goes out as a Reel. A longer one goes to your Page as a regular video. You can also ask Claude to share the video to your Page's story, if it's 60 seconds or less.

Profaily has no way for Claude to read or answer comments and Messenger messages.

[Try Profaily free for 14 days](https://app.useprofaily.com/auth/register?utm_source=blog&utm_medium=article&utm_campaign=can-claude-post-to-facebook "button")

## Frequently asked questions {#faq}

### Can Claude post on Facebook for me?

Yes, to a Facebook Page, once you connect it to a posting tool. Claude prepares the post and the tool publishes it after you say yes. It can't do this for your personal profile.

### Can Claude post to Facebook groups?

Not through an approved tool. Facebook removed group posting for outside apps in April 2024. Claude can write the post, and you paste it into the group.

### Can Claude post to Facebook Marketplace?

Not through an approved tool. The ones Enrich Labs found were unofficial, and the best-known one reads your browser's login cookies. Ask Claude to write the listing, then post it yourself.

### Can Claude run Facebook ads?

Yes, with Meta's own ads connector. It's separate from posting to your Page, so you may end up using two connectors. Ads spend real money, so check every change before you approve it.

### Can Claude reply to Facebook comments and messages?

Only with a connector built for it. Messages from strangers can contain instructions meant to trick Claude, so have it draft replies for you to send.

### Is it safe to connect Claude to Facebook?

It's safer if you sign in on Facebook's own page and share only the Pages you need. Avoid any tool that asks for your Facebook password or your browser cookies.

## Related guides

- [Is it safe to let Claude post to Facebook?](/blog/is-it-safe-to-let-claude-post-to-facebook)
- [Is it safe to let Claude post to social media from your browser?](/blog/is-it-safe-to-let-claude-post-to-social-media)
- [Can Claude post to social media?](/blog/can-claude-post-to-social-media)
- [Can Claude post to Instagram?](/blog/can-claude-post-to-instagram)
- [Can Claude post to TikTok?](/blog/can-claude-post-to-tiktok)
- [Can Claude upload videos to YouTube?](/blog/can-claude-upload-to-youtube)
- [How to post Reels on a Facebook Page](/blog/post-reels-on-facebook-page)
- [Instagram Reels not sharing to Facebook? How to fix it](/blog/instagram-reels-not-sharing-to-facebook)
- [How to share Shorts and TikToks to Facebook Reels](/blog/share-youtube-shorts-and-tiktoks-to-facebook-reels)
