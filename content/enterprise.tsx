import type { IconName } from "@/components/ui/Glyph";
import type { Currency } from "@/content/plans";
import { SUPPORT_EMAIL } from "@/content/contact";
import { platformSignup } from "@/lib/links";

export const enterpriseMeta = {
  title: "Profaily Enterprise: video publishing for your product | Profaily",
  description:
    "Add TikTok, Instagram, YouTube and Facebook publishing to your own product. Create accounts for your users through an API, let them connect on a hosted page, and publish their videos from your software.",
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
  title: "Add video publishing to your product",
  lede: "Create an account for each of your users through an API. They connect TikTok, Instagram, YouTube and Facebook on a page that carries your name and logo. Your software schedules and publishes their videos.",
};

export type Step = { heading: string; body: string };

/** A real sequence: what happens, in order, from sign-up to a published video. */
export const enterpriseSteps: Step[] = [
  { heading: "Your user signs up", body: "Your server creates a customer with one call. Sending the same customer again returns the same one, so a retry never makes a duplicate." },
  { heading: "They choose Connect socials", body: "Your server asks for a link for that customer and sends them to it. The link is single use and expires after 30 minutes." },
  { heading: "They connect each channel", body: "A page with your name and logo lists the channels. Each button opens the platform's own sign-in. Your user never sees a Profaily account." },
  { heading: "Your software publishes", body: "Upload, schedule and publish with the same API key, acting for one customer at a time. Webhooks tell you when a video goes out, fails, or a channel needs a new sign-in." },
];

export type Feature = { icon: IconName; heading: string; body: string };

export const enterpriseFeatures: Feature[] = [
  { icon: "layers", heading: "Customers can run several brands", body: "Each customer can have several brands, each with its own channels, files and videos. A customer can only ever reach its own." },
  { icon: "eye", heading: "A usage report that matches the invoice", body: "An endpoint lists every brand this month with its connected channels, so the bill is never a surprise and you can bill your own users from the same numbers." },
  { icon: "bell", heading: "Webhooks for the whole platform", body: "Post results and channel changes arrive at your endpoint, signed, naming the customer and the brand." },
  { icon: "seal", heading: "A free Sandbox", body: "Build and test with two accounts. Every check runs, and nothing is sent to a platform." },
  { icon: "roles", heading: "You set the limits", body: "Cap the brands any one customer can create. Over the cap the API says so, instead of letting a bill grow." },
  { icon: "shield", heading: "Access you can switch off", body: "Suspend a customer or your whole platform. Reads keep working and changes stop." },
];

export type PlanCol = {
  name: string;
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
    fee: same("Free"),
    included: "2 test accounts",
    extra: same(["Posts are checked and shown as published, but never sent to a platform"]),
    setup: same("None"),
    cta: "Start free",
    href: platformSignup({ plan: "sandbox" }),
  },
  {
    name: "Launch",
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
    fee: same("Custom"),
    included: "Agreed in the contract",
    extra: { ngn: ["Over 2,000 accounts, priced per account from ₦1,000", "Your own YouTube upload allowance"], usd: ["Over 2,000 accounts, priced per account in the contract", "Your own YouTube upload allowance"] },
    setup: same("Agreed in the contract"),
    cta: "Talk to us",
    href: enterpriseMail,
  },
];

export const enterpriseCounting = [
  { heading: "One brand is one account", body: "A customer with three brands is three accounts. Channels are not counted, and posting is unlimited within each platform's own limits." },
  { heading: "Charged on the month's highest count", body: "Each account is billed for the most brands it had that month, then the accounts are added up. Deleting one stops the charge from the next month." },
  { heading: "Only accounts in use", body: "An account with no connected channel in the month costs nothing, so people who sign up and never connect are free." },
  { heading: "You pay, they don't", body: "You pay Profaily by card and charge your users whatever you like. Profaily never bills your users. The plan renews on its own, and extra accounts are charged on the first of the next month. Prices exclude VAT." },
];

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
    q: "Are there limits on how much my users can publish?",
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
