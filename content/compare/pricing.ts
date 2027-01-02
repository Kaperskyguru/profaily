/**
 * Price and limits on each compare page: the plan a solo creator would pick and the plan a team would pick,
 * Profaily next to the rival. Rival figures come from the rival's own pricing page, read from Nigeria on
 * CHECKED (Buffer, Publer and Hootsuite show the same US-dollar prices to every region). Profaily's come from
 * content/plans.ts, which follows the backend catalog.
 *
 * The price row is what posting to TikTok, Instagram and YouTube costs a month on monthly billing, so a
 * per-channel or per-account price (Buffer, Publer) is shown for three channels. Hootsuite publishes only its
 * yearly price, so its row says so.
 *
 * Regional prices: a visitor billed in naira sees Profaily's naira price, and each rival's dollar price in
 * naira at NGN_PER_USD (the CBN's official NFEM rate on RATE_DATE), marked "about" with the dollar price under
 * it, since every rival here bills Nigeria in US dollars. Update the rate, its date and CHECKED together.
 */
import { plans } from "@/content/plans";

export const CHECKED = "20 November 2026";
/** CBN NFEM volume-weighted rate, ₦ per $1. */
export const NGN_PER_USD = 1387.11;
export const RATE_DATE = "30 December 2026";

/** One plan's column. `usd` is the monthly price for TikTok, Instagram and YouTube; `basis` says how it adds up. */
export type PlanColumn = {
  name: string;
  usd: number;
  basis?: string;
  brands: string;
  channels: string;
  people: string;
  posts: string;
};

export type TeamColumn = PlanColumn & { approvals: string; trial: string };

export type RivalPricing = { solo: PlanColumn; team: TeamColumn };

/** The rows of each block, in order. */
export const soloRows = [
  { key: "brands", label: "Brands" },
  { key: "channels", label: "Channels" },
  { key: "people", label: "People" },
  { key: "posts", label: "Posts" },
] as const;

export const teamRows = [...soloRows, { key: "approvals", label: "Approvals before posting" }, { key: "trial", label: "Free trial" }] as const;

const [creator, business] = plans;

/** Profaily's two columns. Prices are taken from content/plans.ts in the visitor's currency at render time. */
export const profaily = {
  solo: { name: creator.name, brands: "1", channels: "4", people: "Just you", posts: "Unlimited" },
  team: { name: business.name, brands: "3", channels: "12", people: "5", posts: "Unlimited", approvals: "Yes", trial: "14 days" },
} as const;

export const rivalPricing: Record<string, RivalPricing> = {
  "buffer-alternative": {
    solo: { name: "Essentials", usd: 18, basis: "$6 per channel", brands: "Not stated", channels: "Paid per channel", people: "Just you", posts: "Unlimited" },
    team: { name: "Team", usd: 36, basis: "$12 per channel", brands: "Not stated", channels: "Paid per channel", people: "Unlimited", posts: "Unlimited", approvals: "Yes", trial: "14 days" },
  },
  // later.com/pricing prints only yearly ($18.75 / $37.50); monthly is derived from "Annual plans save 25%": $25 / $50.
  "later-alternative": {
    solo: { name: "Starter", usd: 25, brands: "1 social set", channels: "1 of each network", people: "Just you", posts: "30 per profile a month" },
    team: { name: "Growth", usd: 50, brands: "2 social sets", channels: "2 of each network", people: "2", posts: "180 per profile a month", approvals: "Yes", trial: "14 days" },
  },
  "metricool-alternative": {
    solo: { name: "Starter", usd: 25, basis: "up to 5 brands", brands: "Up to 5", channels: "1 of each network per brand", people: "Just you", posts: "Unlimited, fair use" },
    team: { name: "Advanced", usd: 67, basis: "up to 15 brands", brands: "Up to 15", channels: "1 of each network per brand", people: "Unlimited", posts: "Unlimited, fair use", approvals: "Yes", trial: "Free plan instead" },
  },
  "postiz-alternative": {
    solo: { name: "Standard", usd: 29, brands: "Not stated", channels: "5", people: "Just you", posts: "Unlimited" },
    team: { name: "Team", usd: 39, brands: "Not stated", channels: "10", people: "Unlimited", posts: "Unlimited", approvals: "Preview links only", trial: "7 days" },
  },
  "repurpose-io-alternative": {
    solo: { name: "Starter", usd: 35, brands: "Not stated", channels: "3 per network", people: "Not stated", posts: "1,000 posts a month" },
    team: { name: "Pro", usd: 79, brands: "Up to 10", channels: "10 per network", people: "Not stated", posts: "Unlimited", approvals: "Not stated", trial: "Free plan instead" },
  },
  "hootsuite-alternative": {
    solo: { name: "Essentials", usd: 69, basis: "billed yearly", brands: "Not stated", channels: "5", people: "Just you", posts: "Unlimited" },
    team: { name: "Advanced", usd: 399, basis: "per user, billed yearly", brands: "Not stated", channels: "Unlimited", people: "Paid per seat", posts: "Unlimited", approvals: "Yes", trial: "14 days" },
  },
  "publer-alternative": {
    solo: { name: "Professional", usd: 12, basis: "for 3 accounts", brands: "Unlimited workspaces", channels: "Paid per account", people: "Just you, extra members cost more", posts: "Unlimited" },
    team: { name: "Business", usd: 21, basis: "for 3 accounts", brands: "Unlimited workspaces", channels: "Paid per account", people: "Extra members cost more", posts: "Unlimited", approvals: "With extra members", trial: "14 days" },
  },
  "vista-social-alternative": {
    solo: { name: "Professional", usd: 99, brands: "Not stated", channels: "15 profiles", people: "2", posts: "Unlimited" },
    team: { name: "Professional", usd: 99, brands: "Not stated", channels: "15 profiles", people: "2", posts: "Unlimited", approvals: "Single-step", trial: "14 days" },
  },
  "pallyy-alternative": {
    solo: { name: "Pro", usd: 25, basis: "1 social set, $10 per extra set", brands: "1 social set", channels: "11 accounts", people: "Just you", posts: "Unlimited" },
    team: { name: "Pro", usd: 25, basis: "1 social set, $10 per extra set", brands: "1 social set", channels: "11 accounts", people: "Just you", posts: "Unlimited", approvals: "Clients approve by link", trial: "14 days" },
  },
  "sked-social-alternative": {
    solo: { name: "Grow", usd: 69, basis: "6 profiles included", brands: "Not stated", channels: "6 profiles", people: "3", posts: "Unlimited" },
    team: { name: "Grow", usd: 69, basis: "6 profiles included", brands: "Not stated", channels: "6 profiles", people: "3", posts: "Unlimited", approvals: "2 fixed post statuses; approvals on Accelerate", trial: "14 days" },
  },
  "planoly-alternative": {
    solo: { name: "Starter", usd: 29, brands: "1 social set", channels: "1 of each network", people: "Just you", posts: "Unlimited" },
    team: { name: "Growth", usd: 48, brands: "2 social sets", channels: "1 of each network per set", people: "2", posts: "Unlimited", approvals: "No; comments and report links for clients", trial: "14 days" },
  },
  "plann-alternative": {
    solo: { name: "Power User", usd: 15, brands: "1", channels: "1 of each network", people: "Just you", posts: "Unlimited" },
    team: { name: "Build", usd: 30, brands: "2", channels: "1 of each network per brand", people: "2", posts: "Unlimited", approvals: "Approve in team chat", trial: "7 days" },
  },
  "blotato-alternative": {
    solo: { name: "Solo", usd: 29, brands: "Not stated", channels: "5 accounts", people: "Just you", posts: "200 scheduled at a time" },
    team: { name: "Solo", usd: 29, brands: "Not stated", channels: "5 accounts", people: "Just you", posts: "200 scheduled at a time", approvals: "No", trial: "7 days" },
  },
  "opusclip-alternative": {
    solo: { name: "Starter", usd: 15, basis: "posts only, scheduling is on Pro", brands: "1 brand kit", channels: "1 each on TikTok, Instagram and YouTube", people: "Just you", posts: "Not stated" },
    team: { name: "Pro", usd: 29, brands: "2 brand kits", channels: "6, or 12 with an add-on", people: "2, up to 4 with a second pack", posts: "Not stated", approvals: "Share a project link for review", trial: "Yes, length not stated" },
  },
  "submagic-alternative": {
    solo: { name: "Pro", usd: 39, basis: "per member", brands: "Not stated", channels: "Not stated", people: "Just you", posts: "Unlimited" },
    team: { name: "Business", usd: 69, basis: "per member", brands: "Not stated", channels: "3 per network", people: "Paid per member", posts: "Unlimited", approvals: "Not stated", trial: "Free plan instead" },
  },
  "shortsync-alternative": {
    solo: { name: "Creator", usd: 19.99, basis: "flat price, any number of platforms", brands: "1 workspace", channels: "All platforms; extra connections cost more", people: "Just you", posts: "Unlimited uploads" },
    team: { name: "Team", usd: 59.99, brands: "10 workspaces", channels: "All platforms; extra connections cost more", people: "Team members and client logins", posts: "Unlimited uploads", approvals: "Client approval links; posts don't wait for them", trial: "Free plan instead" },
  },
  "planable-alternative": {
    solo: { name: "Basic", usd: 39, basis: "per workspace, unlimited users", brands: "1 workspace", channels: "4 pages", people: "Unlimited", posts: "60 a month" },
    team: { name: "Pro", usd: 59, basis: "per workspace, unlimited users", brands: "1 workspace", channels: "10 pages", people: "Unlimited", posts: "150 a month", approvals: "Required approval; multi-level on Enterprise", trial: "50 posts, no time limit" },
  },
  "sendible-alternative": {
    solo: { name: "Core", usd: 35, basis: "per workspace, unlimited users", brands: "1 workspace", channels: "6 profiles", people: "Unlimited", posts: "Unlimited, up to 100 a day" },
    team: { name: "Plus", usd: 99, basis: "per workspace, unlimited users", brands: "3 workspaces", channels: "18 profiles", people: "Unlimited", posts: "Unlimited, up to 200 a day", approvals: "Send for approval; required per user from Premium", trial: "14 days" },
  },
  "contentstudio-alternative": {
    solo: { name: "Standard", usd: 29, brands: "1 workspace", channels: "5 social accounts", people: "Just you", posts: "Unlimited" },
    team: { name: "Advanced", usd: 69, basis: "extra users and accounts cost more", brands: "2 workspaces", channels: "10 social accounts", people: "2", posts: "Unlimited", approvals: "Approval workflow; client approvals on Agency", trial: "7 days" },
  },
  // Sprout: approvals per support article 205974715 (Professional and Advanced); Professional shows only its yearly price.
  "sprout-social-alternative": {
    solo: { name: "Essentials", usd: 99, basis: "per seat, billed monthly", brands: "Not stated", channels: "5 social profiles", people: "Paid per seat", posts: "Not stated" },
    team: { name: "Professional", usd: 299, basis: "per seat, billed yearly", brands: "Not stated", channels: "Unlimited profiles", people: "Paid per seat", posts: "Not stated", approvals: "Multi-step workflows", trial: "30 days" },
  },
  "agorapulse-alternative": {
    solo: { name: "Standard", usd: 99, basis: "per user, billed monthly", brands: "Not stated", channels: "10 social profiles", people: "Paid per user", posts: "Unlimited" },
    team: { name: "Professional", usd: 149, basis: "per user, billed monthly", brands: "Not stated", channels: "10 social profiles", people: "Paid per user", posts: "Unlimited", approvals: "One-step; multi-step on Custom", trial: "30 days" },
  },
  "quso-ai-alternative": {
    solo: { name: "Essential", usd: 39, brands: "1 social set, more as an add-on", channels: "1 of each network per set", people: "Just you; seats are an add-on", posts: "50 a month" },
    team: { name: "Growth", usd: 49, basis: "extra seats cost more", brands: "1 social set, more as an add-on", channels: "1 of each network per set", people: "Paid per extra seat", posts: "100 a month", approvals: "Yes, with a paid team seat", trial: "Free plan instead" },
  },
};

/** "$18" or "$18.50". */
export const usd = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

/** A dollar price in naira at NGN_PER_USD, to the nearest ₦100: "₦24,400". */
export const ngn = (n: number) => `₦${(Math.round((n * NGN_PER_USD) / 100) * 100).toLocaleString("en-NG")}`;
