/**
 * What the API reference says about each endpoint, and the example request for
 * it. Fields come from openapi.json and answers from responses.json, both
 * written by the backend; the ids below are the ones in those answers.
 */
import responses from "./responses.json";
import type { Request } from "@/lib/api-docs";

type Answers = Record<string, { body: Record<string, any> }>; // eslint-disable-line @typescript-eslint/no-explicit-any
const answers = responses as unknown as Answers;

const post = answers["post /posts"].body;
const BRAND: string = post.social_set_id;
const POST: string = post.post_id;
const MEDIA: string = post.media_ids[0];
const CHANNEL: string = post.destinations[0].channel_id;
const DESTINATION: string = post.destinations[0].destination_id;
const REVIEWED: string = answers["post /posts/{id}/review"].body.post_id;
const DELETED: string = answers["delete /posts/{id}"].body.video.post_id;
const UPLOAD: string = answers["post /media/uploads"].body.upload_session_id;
const PLAN: string = answers["post /campaigns/validate"].body.plan_id;
const CAMPAIGN: string = answers["post /campaigns"].body.campaign_id;

export type Endpoint = {
  /** As in openapi.json: "post /posts/{id}/schedule". */
  key: string;
  title: string;
  about: string;
  request: Request;
};

export type Group = { id: string; title: string; about: string; endpoints: Endpoint[] };

const endpoint = (key: string, title: string, about: string, request: Omit<Request, "method">): Endpoint => ({
  key,
  title,
  about,
  request: { method: key.split(" ")[0], ...request },
});

export const groups: Group[] = [
  {
    id: "account",
    title: "Account and brands",
    about: "A key belongs to one team. A team holds brands, and each brand has its own connected channels, files and videos. Channels are connected in the Profaily app.",
    endpoints: [
      endpoint("get /account", "Retrieve the account", "The team this key belongs to, its owner, and this month's API usage.", { path: "/account" }),
      endpoint("get /brands", "List brands", "The team and its brands. Use social_set_id wherever a brand is asked for.", { path: "/brands" }),
      endpoint("get /brands/{id}/channels", "List a brand's channels", "The connected accounts a video can be sent to, and whether any needs reconnecting.", { path: `/brands/${BRAND}/channels` }),
    ],
  },
  {
    id: "media",
    title: "Files",
    about: "A video must be in the library before it can be published. Upload the file, or have Profaily fetch it from a link. Files are checked before they become ready.",
    endpoints: [
      endpoint("post /media/uploads", "Start an upload", "Returns an address to PUT the file to. It expires after ten minutes.", {
        path: "/media/uploads",
        body: { social_set_id: BRAND, filename: "autumn-blend.mp4", content_type: "video/mp4", size_bytes: 18874368, sha256: "9f2c4e1b7a0d5c3e8f6a1b2c4d7e9f0a3b5c7d9e1f2a4b6c8d0e2f4a6b8c0d2e" },
      }),
      endpoint("post /media/uploads/{id}/complete", "Complete an upload", "Call after the PUT. The answer is ready, or processing; then poll the file until it is ready.", { path: `/media/uploads/${UPLOAD}/complete` }),
      endpoint("post /media/imports", "Import from a link", "Profaily fetches the file in the background. Poll the returned media_id until it is ready or failed.", {
        path: "/media/imports",
        body: { social_set_id: BRAND, url: "https://cdn.northwind.example/films/holiday.mp4" },
      }),
      endpoint("get /media/{id}", "Retrieve a file", "One file with its status, size and duration.", { path: `/media/${MEDIA}` }),
      endpoint("get /media", "List files", "The team's files, newest first.", { path: "/media", query: { social_set_id: BRAND, limit: "20" } }),
    ],
  },
  {
    id: "videos",
    title: "Videos",
    about: "A video is a draft until it is scheduled or published. It has one destination per channel, each with its own status. The API calls videos posts.",
    endpoints: [
      endpoint("post /posts", "Create a draft", "Nothing is scheduled. The answer carries a verdict per destination, so problems show now rather than at publish time.", {
        path: "/posts",
        body: { social_set_id: BRAND, media_ids: [MEDIA], caption: "Our spring blend is here.", title: "Spring blend", channel_ids: [CHANNEL], platform_options: { youtube: { madeForKids: false } } },
      }),
      endpoint("get /posts", "List videos", "A brand's videos, most recently edited first.", { path: "/posts", query: { social_set_id: BRAND, tab: "drafts", limit: "20" } }),
      endpoint("get /posts/{id}", "Retrieve a video", "The video, its destinations, review state and current version.", { path: `/posts/${POST}` }),
      endpoint("patch /posts/{id}", "Update a video", "Send only what changes. Changing a scheduled video also needs the publish permission.", { path: `/posts/${POST}`, body: { caption: "Our spring blend is here. Order today." } }),
      endpoint("delete /posts/{id}", "Delete a draft", "Only drafts. Unschedule a scheduled video first.", { path: `/posts/${DELETED}` }),
      endpoint("get /posts/{id}/status", "Retrieve publishing status", "Each destination's status, attempts, link once published, and why it failed.", { path: `/posts/${POST}/status` }),
      endpoint("get /calendar", "Read the calendar", "Scheduled and published videos between two times, up to 62 days apart.", { path: "/calendar", query: { social_set_ids: BRAND, from: "2027-01-01T00:00:00Z", to: "2027-01-31T00:00:00Z" } }),
    ],
  },
  {
    id: "publishing",
    title: "Scheduling and publishing",
    about: "Schedule, reschedule and publish accept ?dry_run=true: the answer says whether every destination would accept the video, and nothing changes. Send an Idempotency-Key with each of these.",
    endpoints: [
      endpoint("post /posts/{id}/schedule", "Schedule a video", "At a time you give, or in the brand's next open queue slot.", { path: `/posts/${POST}/schedule`, body: { scheduled_at: "2027-01-15T09:00:00Z" } }),
      endpoint("patch /posts/{id}/schedule", "Reschedule a video", "Move a scheduled video to another time.", { path: `/posts/${POST}/schedule`, body: { scheduled_at: "2027-01-16T09:00:00Z" } }),
      endpoint("delete /posts/{id}/schedule", "Unschedule a video", "It becomes a draft again. Refused once any destination is publishing or published.", { path: `/posts/${POST}/schedule` }),
      endpoint("post /posts/{id}/publish", "Publish now", "Sends the video to every destination. The answer returns at once with status scheduled and scheduled_at set to now; read GET /posts/{id}/status to follow each destination. This cannot be undone from Profaily once a platform has it.", { path: `/posts/${POST}/publish` }),
      endpoint("post /posts/{id}/retry", "Retry a destination", "Send one failed destination again.", { path: `/posts/${POST}/retry`, body: { destination_id: DESTINATION } }),
    ],
  },
  {
    id: "review",
    title: "Review",
    about: "The same approval flow as the app, on plans that include approvals. A video in review goes out only once it is approved.",
    endpoints: [
      endpoint("post /posts/{id}/review", "Send for review", "Ask for approval before the video goes out.", { path: `/posts/${REVIEWED}/review`, body: { channel_ids: [CHANNEL] } }),
      endpoint("post /posts/{id}/review/approve", "Approve", "Approves the open review and schedules the video.", { path: `/posts/${REVIEWED}/review/approve` }),
      endpoint("post /posts/{id}/review/request-changes", "Request changes", "Sends the video back with a note.", { path: `/posts/${REVIEWED}/review/request-changes`, body: { note: "Please shorten the opening." } }),
      endpoint("get /posts/{id}/review-link", "Get the review link", "A public page for the video, turned on if it was off. Needs the write permission.", { path: `/posts/${POST}/review-link` }),
    ],
  },
  {
    id: "campaigns",
    title: "Campaigns",
    about: "Plan many videos at once. Validate first, read each row's verdict, then commit the plan.",
    endpoints: [
      endpoint("post /campaigns/validate", "Validate a plan", "Checks every row and gives its time. Nothing is created.", {
        path: "/campaigns/validate",
        body: { social_set_id: BRAND, name: "Spring launch", items: [{ media_id: MEDIA, caption: "Day one", title: "Day one", platforms: ["youtube"], scheduled_at: "2027-01-18T09:00:00Z" }], answers: { made_for_kids: false } },
      }),
      endpoint("post /campaigns", "Commit a plan", "Every ready row becomes a scheduled video.", { path: "/campaigns", body: { plan_id: PLAN } }),
      endpoint("get /campaigns", "List campaigns", "Newest first.", { path: "/campaigns", query: { limit: "20" } }),
      endpoint("get /campaigns/{id}", "Retrieve a campaign", "Each video of the campaign as it is now.", { path: `/campaigns/${CAMPAIGN}` }),
      endpoint("delete /campaigns/{id}", "Cancel a campaign", "Unschedules everything that has not gone out. Nothing is deleted.", { path: `/campaigns/${CAMPAIGN}` }),
    ],
  },
];
