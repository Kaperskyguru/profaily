---
title: "How to connect Slack to Profaily"
description: "A team admin adds Profaily to Slack in Settings → AI & Integrations → Slack, links a channel to a brand with /profaily link, and each person connects their own Profaily account the first time they use it. It's on Business and Agency."
section: "Slack"
order: 1
updated: "2026-12-25"
related:
  - "use-profaily-in-slack"
  - "approve-videos-in-slack"
  - "invite-your-team"
faq:
  - q: "Which plans can use Slack?"
    a: "Business and Agency. On a Creator plan, the Slack screen in Settings invites you to upgrade."
  - q: "Who can add Profaily to our Slack workspace?"
    a: "An Admin of the Profaily team, on a Business or Agency plan. If your Slack workspace requires approval for new apps, a Slack admin approves it first."
  - q: "Do I need to invite Profaily to a channel?"
    a: "For a private channel, yes: invite Profaily first, then link the channel. For a public channel, Profaily joins when you link it."
  - q: "Does Profaily see our Slack messages?"
    a: "Profaily only acts on what is meant for it: files and links shared in a channel you linked, replies in the thread of a Profaily card, and messages that mention or are sent to Profaily. It keeps no other message."
---

You need to be an **Admin** of your Profaily team, and the team owner needs a Business or Agency plan. You also need to be allowed to add apps to your Slack workspace. If you aren't, Slack asks an admin to approve it.

There are four parts: add Profaily to Slack, link a channel to a brand, connect your own Profaily account, and check that it works. The first two are done once for the team. The third is done once by each person.

## Add Profaily to Slack {#add}

1. In Profaily, open **Settings** and choose **AI & Integrations**, then open **Slack**.

   ![The Slack screen in Profaily's Settings, under AI & Integrations, with a Team menu and an Add to Slack button.](/assets/help/connect-slack/open-slack-settings.jpg)

2. If you manage several Profaily teams, choose the one you want in the **Team** menu first. One Slack workspace can serve several of your teams, so you can repeat these steps for each.
3. Press **Add to Slack**.
4. Slack opens a page titled **Allow Profaily to access Slack**. Under **Where do you want to use Profaily?**, choose your workspace, read what Profaily may do, and press **Allow**.

   ![Slack's page asking to allow Profaily to access Slack, with the workspace menu and the Cancel and Allow buttons.](/assets/help/connect-slack/allow-profaily.jpg)

5. You land back in Profaily with the message **Slack is connected.** The Slack screen now reads **Connected to** followed by your workspace's name, with a **Disconnect Slack** button beside it.

   ![The Slack screen after connecting, showing the team and the line Connected to MB HQ with a Disconnect Slack button.](/assets/help/connect-slack/connected.jpg)

Check that the **Team** menu shows the team you meant to connect. If it shows another team, choose yours: the connection is saved for the team you chose before you pressed **Add to Slack**.

## Link a channel to a brand {#link}

A linked channel is where a brand's videos waiting for review, comments, publishing results and channel alerts are posted. Link one channel for each group of people who should see a brand's activity.

1. For a private channel, invite Profaily first: type `/invite @Profaily` in the channel and send it. A public channel needs no invite.
2. In the channel, type `/profaily link` and send it. Only an Admin of the Profaily team can do this.
3. A form titled **Link this channel** opens. Under **Brands**, choose the brands the channel follows. A channel can follow one brand, several, or all of them (up to 20).
4. Tick **Also follow brands added to the team later** if the channel should follow every new brand as it is created.
5. Under **Updates**, tick what the channel posts: **Reviews**, **Comments**, **Publishing results** and **Channel health**. All four are ticked to begin with.
6. Press **Link**.

![The Link this channel form in Slack, with the Brands menu, the box to follow brands added later, and the four Updates checkboxes.](/assets/help/connect-slack/link-this-channel.jpg)

The channel now appears under **Channels** in Settings → AI & Integrations → Slack. The same choices are there, with a few more: a **Daily digest**, a **Weekly digest**, and **Remind after** a number of hours, which is when Profaily reminds people about a video that is still waiting for a decision. In Settings the **Publishing** box is the one called **Publishing results** in Slack.

![A linked channel's settings in Profaily: All brands, the four update checkboxes, daily and weekly digest boxes and the reminder hours.](/assets/help/connect-slack/channel-options.jpg)

To change a linked channel from Slack, type `/profaily link` in it again. The form is now titled **Change this channel** and its button is **Save**.

![The Change this channel form in Slack, showing the choices already made for a linked channel and a Save button.](/assets/help/connect-slack/change-this-channel.jpg)

Two warnings can appear on a channel's row in Settings:

- **Everyone in your Slack workspace can see this brand's activity in this channel.** The channel is public. Link a private channel if the brand's activity should stay with a few people.
- **People from other companies in this channel will see every brand it follows.** The channel is shared with another company (Slack Connect) and follows more than one brand. Link it to one brand instead.

To unlink a channel, press **Unlink** on its row in Settings.

## Connect your own Profaily account {#account}

Each person connects once, so that what they do in Slack is done as them and with their role. Admins do this too.

1. In any channel where Profaily is, type a Profaily command such as `/profaily today` and send it.
2. Profaily replies with a message only you can see and a **Connect your Profaily account** button. Press it.
3. Sign in to Profaily if you aren't already, check that the Slack account named on the page is yours, and press **Connect**.
4. The page says **Your Slack account is connected. You can close this tab.** Close it and go back to Slack.

Type `/profaily today` again. You now get an answer.

To disconnect your own account later, open **Settings → Your user** and press **Unlink** next to your Slack account.

## Check that it works {#check}

1. In the linked channel, type `/profaily help`. Profaily lists its commands, and only you see the list.
2. Type `/profaily today`. It answers with what goes out today, or **Nothing is scheduled.** if the calendar is empty.
3. Send a video for review in Profaily, on a brand the channel follows. A card with **Approve** and **Request changes** buttons appears in the channel.

If a step doesn't behave as described, use the list below.

## If it doesn't work {#troubleshoot}

- **Add to Slack answers "Slack is on Business and Agency."** The team's owner is on a Creator plan. Upgrade the plan, or choose a team owned by a Business or Agency account.
- **Slack shows an error after Allow, or Profaily says "We couldn't connect Slack."** Start again from Profaily, in the same browser. The install is tied to the browser that started it, and the link expires after ten minutes.
- **"Invite @Profaily to the channel first."** The channel is private. Type `/invite @Profaily` in it and link it again.
- **A channel shows "Profaily was removed from this channel."** Someone removed the app from the channel. Add it back, then press **Resume** on the channel's row.
- **`/profaily link` answers "Only team admins can do this."** Your Profaily role is lower than Admin. Ask an Admin to do it, or to change your role.
- **Nothing is posted.** Check that the update you expect is ticked on the channel's row, and that the video belongs to a brand the channel follows.

## Disconnect Slack {#disconnect}

In Profaily, open **Settings → AI & Integrations → Slack** and press **Disconnect Slack**. Profaily removes your channel links and stops posting. The app is removed from your Slack workspace unless another of your Profaily teams still uses it.

You can also remove the app in Slack. Profaily stops straight away, and the Slack screen shows that access was removed.

To use Profaily in the channels you linked, read [Use Profaily in Slack](/help/use-profaily-in-slack).
