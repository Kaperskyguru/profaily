import type { Currency } from "@/content/plans";
import { SUPPORT_EMAIL } from "@/content/contact";
import { platformSignup } from "@/lib/links";

export const enterpriseMeta = {
  title: "Profaily Enterprise: video distribution for your product | Profaily",
  description:
    "Add TikTok, Instagram, YouTube and Facebook distribution to your own product. Create accounts for your users through an API, let them connect on a hosted page, and distribute their videos from your software.",
  path: "/pricing/enterprise",
};

/** There is no form backend on this site: the ask opens an email with the questions we need answered. */
export const enterpriseMail =
  `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Profaily Enterprise")}` +
  `&body=${encodeURIComponent(
    [
      "Hello Profaily,",
      "",
      "Company and website:",
      "What we want to offer our users:",
      "How many users we expect to connect in the first year:",
      "Which channels they need (TikTok, Instagram, YouTube, Facebook):",
      "Billing country (Nigeria is billed in naira, everywhere else in US dollars):",
    ].join("\n"),
  )}`;

/** The one place a visitor starts: the app's sign-up, on Sandbox unless a plan was chosen. */
export const enterpriseSignup = platformSignup();

export const enterpriseHero = {
  pill: "Profaily Enterprise",
  title: "Add video distribution to your product",
  lede: "One API creates an account for each of your users. They connect TikTok, Instagram, YouTube and Facebook on a page that carries your name and logo.",
};

export type StepMedia =
  | { kind: "image"; src: string; alt: string; width: number; height: number; frame?: boolean }
  | { kind: "code"; text: string };

export type Step = { heading: string; body: string; media: StepMedia };

/**
 * A real sequence: what happens, in order, from sign-up to a distributed video. The pictures are captures of the
 * running product (a sample partner, "Northwind Studio"), and the code is the API's own answers with the long
 * ids shortened; nothing is drawn.
 */
export const enterpriseSteps: Step[] = [
  {
    heading: "Your user signs up",
    body: "Your server creates a customer with one call. Sending the same customer again returns the same one, so a retry never makes a duplicate. They appear in your Platform page at once.",
    media: { kind: "image", src: "/assets/enterprise/step-1-platform-customers-2.webp", alt: "The Platform page of a sample partner, Northwind Studio: the Launch plan with 3 of 20 accounts in use, and a customers list with Northwind Coffee, Bay Bakery and Chen Studio.", width: 1200, height: 1044, frame: true },
  },
  {
    heading: "They choose Connect socials",
    body: "Your server asks for a link for that customer and sends them to it. The link is single use and expires after 30 minutes.",
    media: {
      kind: "code",
      text: `POST /customers/a93b028c…/connect-links
{ "brand_id": "889f8062…",
  "return_url": "https://app.northwind.example/connected" }

201 Created
{ "url": "https://app.useprofaily.com/connect/tC931NZ3…",
  "expires_at": "2026-12-16T11:00:14.342Z" }`,
    },
  },
  {
    heading: "They connect each channel",
    body: "A page with your name lists the channels. Each button opens the platform's own sign-in. Your user never sees a Profaily account.",
    media: { kind: "image", src: "/assets/enterprise/step-3-connect-card.webp", alt: "The hosted connect page for Northwind Studio: TikTok and YouTube connected, Instagram and Facebook with Connect buttons, 2 of 4 connected.", width: 880, height: 1512 },
  },
  {
    heading: "Your software distributes",
    body: "Upload, schedule and distribute with the same API key, acting for one customer at a time. Webhooks tell you when a channel needs a new sign-in.",
    media: {
      kind: "code",
      text: `GET /brands/889f8062…/channels
Profaily-Customer: a93b028c…

200 OK
{ "channels": [
    { "channel_id": "9aab06a3…", "platform": "tiktok",
      "handle": "@northwindroasters", "status": "active",
      "capabilities": { "publishes_video": true } },
    { "channel_id": "3bf8e3b6…", "platform": "youtube",
      "status": "active",
      "capabilities": { "publishes_video": true } } ] }`,
    },
  },
];

export type FeatureId = "brands" | "usage" | "webhooks" | "sandbox" | "limits" | "suspend";
export type Feature = { id: FeatureId; heading: string; body: string };

export const enterpriseFeatures: Feature[] = [
  { id: "brands", heading: "Customers can run several brands", body: "Each brand has its own channels, files and videos. A customer can only ever reach its own." },
  { id: "usage", heading: "A usage report that matches the invoice", body: "Every brand this month with its connected channels, so the bill is never a surprise and you can bill your own users from the same numbers." },
  { id: "webhooks", heading: "Webhooks for the whole platform", body: "Post results and channel changes arrive at your endpoint, signed, naming the customer and the brand." },
  { id: "sandbox", heading: "A free Sandbox", body: "Build and test with two accounts. Every check runs, and nothing is sent to a platform." },
  { id: "limits", heading: "You set the limits", body: "Cap the brands any one customer can create. Over the cap the API says so, instead of letting a bill grow." },
  { id: "suspend", heading: "Access you can switch off", body: "Suspend a customer or your whole platform. Reads keep working and changes stop." },
];

export type PlanCol = {
  name: string;
  audience: string;
  /** Monthly platform fee. */
  fee: Record<Currency, string>;
  included: string;
  /** The bands after the included accounts. */
  extra: Record<Currency, string[]>;
  setup: Record<Currency, string>;
  cta: string;
  /** Where the button goes: the app's sign-up with this plan chosen, or an email for a contract. */
  href: string;
  featured?: boolean;
};

const same = <T,>(v: T): Record<Currency, T> => ({ ngn: v, usd: v });

export const enterprisePlans: PlanCol[] = [
  {
    name: "Sandbox",
    audience: "Build and test your integration.",
    fee: same("Free"),
    included: "2 test accounts",
    extra: same(["Posts are checked and shown as published, but never sent to a platform"]),
    setup: same("None"),
    cta: "Start free",
    href: platformSignup({ plan: "sandbox" }),
  },
  {
    name: "Launch",
    audience: "Go live with your first customers.",
    fee: { ngn: "₦99,900", usd: "$199" },
    included: "20 accounts",
    extra: { ngn: ["Accounts 21 to 100: ₦3,000 each"], usd: ["Accounts 21 to 100: $6 each"] },
    setup: { ngn: "₦250,000 once; covers the first month", usd: "$499 once; covers the first month" },
    cta: "Start with Launch",
    href: platformSignup({ plan: "launch" }),
    featured: true,
  },
  {
    name: "Scale",
    audience: "A growing base of customers.",
    fee: { ngn: "₦299,900", usd: "$599" },
    included: "100 accounts",
    extra: {
      ngn: ["Accounts 101 to 500: ₦2,000 each", "Accounts 501 to 2,000: ₦1,500 each"],
      usd: ["Accounts 101 to 500: $4 each", "Accounts 501 to 2,000: $2.50 each"],
    },
    setup: { ngn: "₦250,000 once; covers the first month", usd: "$499 once; covers the first month" },
    cta: "Start with Scale",
    href: platformSignup({ plan: "scale" }),
  },
  {
    name: "Enterprise",
    audience: "Contracts and custom terms.",
    fee: same("Custom"),
    included: "Agreed in the contract",
    extra: { ngn: ["Over 2,000 accounts, priced per account from ₦1,000", "Your own YouTube upload allowance"], usd: ["Over 2,000 accounts, priced per account in the contract", "Your own YouTube upload allowance"] },
    setup: same("Agreed in the contract"),
    cta: "Talk to us",
    href: enterpriseMail,
  },
];

export const enterpriseCounting = [
  { heading: "One brand is one account.", body: "Channels are not counted, and posting is unlimited within each platform's own limits." },
  { heading: "The month's highest count.", body: "Each account is billed for the most brands it had that month. Deleting one stops the charge from the next month." },
  { heading: "Only accounts in use.", body: "An account with no connected channel in the month costs nothing, so people who sign up and never connect are free." },
  { heading: "You pay, they don't.", body: "You pay Profaily by card and charge your users whatever you like. Extra accounts are charged on the first of the next month." },
];

/** A month, as the slip shows it: the arithmetic is the real price list, the customers are examples. */
export const enterpriseExample = {
  accounts: 25,
  included: 20,
  rows: [
    { who: "Northwind Coffee", note: "3 brands, all connected", accounts: 3 },
    { who: "Bay Bakery", note: "1 brand", accounts: 1 },
    { who: "Chen Studio", note: "2 brands, no channel connected", accounts: 0 },
    { who: "21 more customers", note: "1 account each", accounts: 21 },
  ],
  fee: { ngn: 99_900, usd: 199 } as Record<Currency, number>,
  unit: { ngn: 3_000, usd: 6 } as Record<Currency, number>,
};

export const enterpriseFaq = [
  {
    q: "Whose apps do my users sign in through?",
    a: "Profaily's. Your users see Profaily on each platform's consent screen, and the connect page says Powered by Profaily next to your name and logo. You do not apply for TikTok, Meta or Google access yourself.",
  },
  {
    q: "Do my users need a Profaily account?",
    a: "No. They are never asked to sign in to Profaily, and they get no email from us. Everything they see is on your product and the connect page.",
  },
  {
    q: "Can the connect page use my own domain?",
    a: "Not yet. The page is on Profaily's domain with your name and logo. Your own domain is planned.",
  },
  {
    q: "Are there limits on how much my users can distribute?",
    a: "Posting is unlimited within fair use. Each platform has its own caps, and YouTube uploads are also limited per day for the whole platform. We set an upload allowance for you and raise it as your volume needs.",
  },
  {
    q: "Which currency do we pay in?",
    a: "Companies billed in Nigeria pay in naira through Paystack. Everyone else pays in US dollars. The plan renews on its own, and any accounts beyond the included ones are charged to the same card on the first of the next month, matching the usage report.",
  },
  {
    q: "What happens when one of my users leaves?",
    a: "Delete the customer through the API. Their channels are disconnected, their files and videos are deleted, and the charge stops from the next month.",
  },
];
