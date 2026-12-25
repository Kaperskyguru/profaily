/**
 * /slack: Profaily for Slack. Every claim here is checked against the backend (src/modules/slack/**) and the
 * app's Settings → AI & Integrations → Slack screen. No screenshots until real ones are captured in a real
 * workspace (`yarn shot`); the page says what happens in words. No prices: Slack is on Business and Agency.
 */

export const slackPage = {
  meta: {
    title: "Profaily for Slack: review, schedule and publish videos from Slack",
    description:
      "Add Profaily to Slack. Your team approves, comments, schedules and retries videos in the channels it already uses, and clients can approve in a shared channel. Nothing goes out without a click.",
    path: "/slack",
  },
  hero: {
    pill: "For teams that work in Slack",
    title: "Run your video schedule from Slack",
    lede: "Videos waiting for review, comments, publishing results and channel alerts arrive in the Slack channel you choose. Your team approves, comments, schedules and retries them there, and clients can approve in a shared channel without a Profaily seat.",
  },
  /** What a team does there. Each is a thing the app does today. */
  does: [
    {
      title: "Review and approve",
      body: "A video sent for review appears as a card with the brand, destinations, time and a link to watch it. Approve schedules it. Request changes asks for a note and sends it back. The card updates in place to say who decided.",
    },
    {
      title: "Comment in the thread",
      body: "Reply in a card's thread and your reply becomes a comment on the video in Profaily. Comments made in Profaily appear in the same thread.",
    },
    {
      title: "Know what went out, and fix what didn't",
      body: "Each published video gets a result card with a link to every destination. A destination that failed shows why, with a Retry button.",
    },
    {
      title: "Make a draft from a video you share",
      body: "Drop a video in a linked channel, paste a Google Drive, Dropbox or OneDrive link, or paste a link to a Slack file. Press Make draft and Profaily imports it and posts the draft with an Edit button.",
    },
    {
      title: "Schedule and publish",
      body: "A draft card has Edit, Send for review, Schedule and Publish now. Publish now asks you to confirm in Slack first.",
    },
    {
      title: "Stay on top of the day",
      body: "Daily and weekly summaries say what goes out, what is waiting and what failed. A reminder is posted when a review has waited longer than you set. The App Home tab lists your reviews, today's schedule and your drafts.",
    },
  ],
  commands: [
    { cmd: "/profaily today · week", what: "What is going out today, or in the next 7 days." },
    { cmd: "/profaily drafts · reviews · failed · health", what: "Drafts to finish, videos waiting for review, destinations that failed, and the health of your channels." },
    { cmd: "/profaily new · schedule", what: "Make a draft video, or schedule one of your drafts." },
    { cmd: "/profaily access", what: "Who is on the team, their roles and their brands." },
    { cmd: "/profaily invite @person role [brand]", what: "Invite someone to the team with a role. Team admins only. It is the same invite as in the app, with the same seat limits." },
    { cmd: "/profaily link · digest · approvers", what: "Set up a channel: its brands and updates, its summaries and reminders, and its client approvers. Team admins only." },
  ],
  agencies: {
    title: "Let clients approve in your channel",
    lede: "Share a channel with your client through Slack Connect, then name the people who may approve for that brand. They approve or request changes from Slack and never need a Profaily account.",
    points: [
      { title: "Only people you name", body: "A client can approve only if a team admin named them as an approver for that brand. Everyone else in the shared channel can read, and nothing more." },
      { title: "What a client can do", body: "Approve, request changes with a note, and comment in a card's thread. They cannot create, edit, schedule or publish videos." },
      { title: "A second sign-off, if you want it", body: "Turn on Client must approve too for a brand and a video needs both a team approval and a client approval before it is scheduled, in either order. The card shows who is still owed." },
      { title: "Their name, not yours", body: "The video's history and comments show the client by name and company, marked as coming from Slack." },
    ],
  },
  assistant: {
    title: "Ask Profaily a question",
    lede: "Message Profaily directly, or mention it in a linked channel, and ask in plain words.",
    asks: [
      "What goes out this week?",
      "What is waiting for review on Acme?",
      "Which destinations failed yesterday, and why?",
      "Schedule the teaser for tomorrow at 9am on TikTok.",
    ],
    note: "It answers questions by reading your brands, as you. When you ask for a change, it never makes it: it posts a card with the change, and only you can confirm it. Team members can ask it; clients cannot. Each message counts as one AI request in your plan's monthly allowance.",
  },
  safety: [
    { title: "A click before anything changes", body: "Approving, scheduling, publishing and retrying are buttons that only the right person can press. Publish now and Retry ask for confirmation first." },
    { title: "Your role still applies", body: "In Slack you act with your role in each team. A viewer cannot change anything. An editor can draft and send for review, and a producer or admin schedules and approves." },
    { title: "Each person connects their own account", body: "The first time someone uses Profaily in Slack, it asks them to connect their Profaily account. Profaily never acts for someone who has not." },
    { title: "A Slack file stays with the people who can open it", body: "A link to a Slack file only works for someone who could open that file in Slack. When you link a public channel to a brand, Profaily warns you that everyone in your workspace can see its activity." },
    { title: "Disconnect in one click", body: "Settings, AI & Integrations, Slack lists your linked channels. Disconnect and Profaily stops posting. The app is removed from your workspace unless another of your teams still uses it." },
  ],
  setup: [
    { title: "Add Profaily to Slack", body: "In Profaily, open Settings, AI & Integrations, Slack and press Add to Slack. A team admin on a Business or Agency plan does this once for the workspace." },
    { title: "Link a channel to a brand", body: "In the channel, type /profaily link. Choose the brands it follows and the updates it should post." },
    { title: "Connect your Profaily account", body: "The first time you use a command, Profaily offers a button to connect your account. It takes a moment." },
    { title: "Name your client approvers", body: "Optional. In Settings, AI & Integrations, Slack, pick the people in a shared channel who may approve for a brand." },
  ],
  faq: [
    { q: "What is Profaily for Slack?", a: "It is a Slack app that connects the Slack channels your team uses to your Profaily brands. Videos waiting for review, comments, publishing results and channel alerts are posted there, and your team can approve, comment, schedule and retry without leaving Slack." },
    { q: "Which plans include it?", a: "Business and Agency. A Creator account sees the Slack screen in Settings with an invitation to upgrade." },
    { q: "Who can add it to our Slack workspace?", a: "An admin of the Profaily team, on a Business or Agency plan, adds it from Settings, AI & Integrations, Slack. If your Slack workspace requires approval for new apps, a Slack admin approves it first." },
    { q: "Do clients need a Profaily account to approve?", a: "No. A team admin names them as approvers for a brand, and they approve from the Slack channel they share with you. They can approve, request changes and comment, and nothing else." },
    { q: "Can Slack publish a video without anyone confirming?", a: "No. Every change is a button pressed by a person with the right role, and Publish now and Retry ask for confirmation. The assistant only proposes changes; you confirm them." },
    { q: "Can I use it in a private channel?", a: "Yes. Invite Profaily to the channel first, then type /profaily link in it. A public channel needs no invite: Profaily joins it when you link it." },
    { q: "What does the Slack assistant send to an AI provider?", a: "Your question and what it reads from your brands to answer it, such as video titles, captions and the calendar. It is sent to OpenAI to produce the answer, with storage turned off. Nothing is sent unless someone asks it a question." },
    { q: "How do I remove it?", a: "In Profaily, open Settings, AI & Integrations, Slack and press Disconnect Slack. Profaily stops posting, and the app is removed from your workspace unless another of your teams still uses it. You can also remove the app in Slack, and Profaily stops straight away." },
  ],
} as const;
