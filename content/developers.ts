/** The guides at the top of /developers. The endpoint reference is content/api/reference.ts. */
import { API_BASE } from "@/lib/api-docs";

export const developersPage = {
  meta: {
    title: "Profaily API reference",
    description: "A REST API for your brands' videos: upload, schedule and publish to YouTube, TikTok, Instagram and Facebook, with signed webhooks. Included in every plan.",
    path: "/developers",
  },
  quickstart: [
    {
      title: "Create a key",
      body: "In Profaily, open Settings, then API. A team's owner or admin creates a key, chooses its permissions and copies it. It is shown once.",
      code: `export PROFAILY_KEY="pk_live_your_key"
curl ${API_BASE}/brands \\
  -H "Authorization: Bearer $PROFAILY_KEY"`,
    },
    {
      title: "Add a video",
      body: "Ask for an upload address, PUT the file to it, then complete the upload.",
      code: `FILE=launch.mp4
curl -X POST ${API_BASE}/media/uploads \\
  -H "Authorization: Bearer $PROFAILY_KEY" \\
  -H "Content-Type: application/json" \\
  -d "{\\"social_set_id\\":\\"BRAND_ID\\",\\"filename\\":\\"$FILE\\",\\"content_type\\":\\"video/mp4\\",
       \\"size_bytes\\":$(wc -c < $FILE),\\"sha256\\":\\"$(shasum -a 256 $FILE | cut -d' ' -f1)\\"}"

curl -X PUT "UPLOAD_URL" -H "Content-Type: video/mp4" --data-binary @$FILE

curl -X POST ${API_BASE}/media/uploads/UPLOAD_SESSION_ID/complete \\
  -H "Authorization: Bearer $PROFAILY_KEY"`,
    },
    {
      title: "Create and schedule",
      body: "Create a draft with the channels it goes to, then schedule it.",
      code: `curl -X POST ${API_BASE}/posts \\
  -H "Authorization: Bearer $PROFAILY_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"social_set_id":"BRAND_ID","media_ids":["MEDIA_ID"],"caption":"Our new release",
       "title":"Our new release","channel_ids":["CHANNEL_ID"],
       "platform_options":{"youtube":{"madeForKids":false}}}'

curl -X POST ${API_BASE}/posts/POST_ID/schedule \\
  -H "Authorization: Bearer $PROFAILY_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: release-42" \\
  -d '{"scheduled_at":"2027-01-15T09:00:00Z"}'`,
    },
  ],
  authentication: {
    body: [
      "Send your key on every request as Authorization: Bearer followed by the key. A key in the address is refused.",
      "A key reaches one team and nothing outside it, and keeps working when team members change. Anything outside the team answers 404.",
      "Keys are for your server. Never put one in a web page or a mobile app. Revoke a key in Settings and it stops working at once.",
    ],
    permissions: [
      { name: "Read", body: "See brands, channels, files, videos and the calendar." },
      { name: "Write", body: "Upload files and create or edit drafts." },
      { name: "Publish", body: "Schedule, publish and change scheduled videos." },
    ],
  },
  errorShape: `{
  "error": {
    "code": "POST_STALE",
    "message": "The video changed since you read it.",
    "details": { "current": { "version": "2027-01-10T08:12:00.000Z" } },
    "request_id": "5eda54b5-8bef-430e-99df-aa897077aedc"
  }
}`,
  errors: [
    { status: "400", code: "INVALID_JSON", when: "The body is not valid JSON." },
    { status: "401", code: "UNAUTHORIZED", when: "No key, a wrong key or a revoked key." },
    { status: "402", code: "ACCOUNT_READ_ONLY", when: "The plan has ended. Reading still works." },
    { status: "403", code: "PERMISSION_DENIED", when: "The key lacks the permission." },
    { status: "404", code: "NOT_FOUND", when: "It does not exist, or this team cannot open it." },
    { status: "409", code: "POST_STALE", when: "The version you sent is outdated." },
    { status: "409", code: "MEDIA_PROCESSING", when: "The file is still being checked." },
    { status: "409", code: "IDEMPOTENCY_CONFLICT", when: "The key was used for a different request." },
    { status: "409", code: "IN_PROGRESS", when: "The same request is still running. Retry shortly." },
    { status: "422", code: "VALIDATION_FAILED", when: "A field is wrong; details.field names it." },
    { status: "422", code: "POST_INVALID", when: "A platform would refuse the video." },
    { status: "429", code: "RATE_LIMITED", when: "Too many requests. Wait for Retry-After." },
    { status: "500", code: "INTERNAL_ERROR", when: "Our fault. Quote request_id to support." },
  ],
  limits: [
    { plan: "Creator", requests: "1,000" },
    { plan: "Business", requests: "10,000" },
    { plan: "Agency", requests: "50,000" },
  ],
  limitHeaders: `RateLimit-Limit: 120
RateLimit-Remaining: 117
RateLimit-Reset: 41`,
  idempotency: `curl -X POST ${API_BASE}/posts/POST_ID/publish \\
  -H "Authorization: Bearer $PROFAILY_KEY" \\
  -H "Idempotency-Key: release-42-publish"`,
  webhookEvents: [
    { name: "post.published", when: "Every destination went out." },
    { name: "post.partially_published", when: "Some went out and some failed." },
    { name: "post.failed", when: "Every destination failed." },
  ],
  webhookPayload: `{
  "id": "1b0c7e52-3a9f-4f0e-9a1d-6a2f5c8e4b71",
  "type": "post.published",
  "created_at": "2027-01-15T09:00:42.000Z",
  "data": {
    "post_id": "c62add92-2001-4c8f-bb77-ceece9966298",
    "social_set_id": "7b5e28b0-8562-42d1-a8d3-f822f940de99",
    "status": "published",
    "destinations": [
      {
        "destination_id": "5eae5e2f-7116-4a28-928e-1d27d7cbd536",
        "channel_id": "378da280-87a0-4adf-9978-b6660e7d5e2a",
        "platform": "youtube",
        "status": "posted",
        "permalink": "https://youtu.be/dQw4w9WgXcQ",
        "failure_reason": null
      }
    ]
  }
}`,
  webhookVerify: `import { createHmac, timingSafeEqual } from "node:crypto";

// body: the raw request body as a string, before any JSON parsing.
export function verify(secret, header, body) {
  const { t, v1 } = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  if (!t || !v1 || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = createHmac("sha256", secret).update(\`\${t}.\${body}\`).digest("hex");
  return expected.length === v1.length && timingSafeEqual(Buffer.from(expected), Buffer.from(v1));
}`,
};
