/**
 * The Platform API reference: what a partner's key adds. Fields and examples come from
 * openapi-platform.json, written by the backend (yarn api:openapi:platform) and checked there
 * against the live API. The ids below are the ones in that file's examples.
 */
import type { Group } from "./reference";
import type { Request } from "@/lib/api-docs";

const CUSTOMER = "7c1f0a52-3b8e-4f6d-9a21-5d0e8b4c1a37";
const BRAND = "0b9e6d14-82a7-4c35-b1f0-3e7a5d9c2b68";
const CUSTOMER_HEADER = { "Profaily-Customer": CUSTOMER };

const endpoint = (key: string, title: string, about: string, request: Omit<Request, "method">) => ({
  key,
  title,
  about,
  request: { method: key.split(" ")[0], ...request } as Request,
});

export const platformGroups: Group[] = [
  {
    id: "platform-customers",
    title: "Customers",
    about: "A customer is one of your users. Create one when they sign up. Your own id for them is the external_id, so creating the same customer twice never makes a second one.",
    endpoints: [
      endpoint("post /customers", "Create a customer", "Returns 201 for a new customer and 200 with the same customer when the external_id exists.", {
        path: "/customers",
        body: { external_id: "user_8231", name: "Northwind Coffee" },
      }),
      endpoint("get /customers", "List customers", "Oldest first, in pages.", { path: "/customers", query: { limit: "50" } }),
      endpoint("get /customers/{id}", "Retrieve a customer", "With the customer's brands and their channels.", { path: `/customers/${CUSTOMER}` }),
      endpoint("patch /customers/{id}", "Update a customer", "Rename a customer or change how many brands it may have.", {
        path: `/customers/${CUSTOMER}`,
        body: { name: "Northwind Roasters", max_brands: 5 },
      }),
      endpoint("delete /customers/{id}", "Delete a customer", "Use it when the user leaves your product. It is permanent.", { path: `/customers/${CUSTOMER}` }),
    ],
  },
  {
    id: "platform-connect",
    title: "Connecting channels",
    about: "The customer connects channels on a page Profaily hosts, with your name and logo. You send them to a single-use link, and they come back to your return_url when they are done.",
    endpoints: [
      endpoint("post /customers/{id}/connect-links", "Create a connect link", "Valid for 30 minutes and for one visit. Ask for a new one each time the customer chooses Connect socials. The customer comes back to your return_url with customer, external_id (your own id for them), brand and status (connected, partial or cancelled) added as query parameters.", {
        path: `/customers/${CUSTOMER}/connect-links`,
        body: { brand_id: BRAND, return_url: "https://app.northwind.example/connected", platforms: ["tiktok", "instagram", "youtube", "facebook"] },
      }),
    ],
  },
  {
    id: "platform-brands",
    title: "Brands",
    about: "A brand holds a customer's channels, files and videos. These calls act for one customer, named in the Profaily-Customer header. The rest of the API (files, videos, scheduling, campaigns) works the same way with that header, and reaches only that customer's brands.",
    endpoints: [
      endpoint("post /brands", "Create a brand", "Each brand is one billable account once it has a connected channel.", {
        path: "/brands",
        body: { name: "Northwind Coffee", timezone: "Africa/Lagos" },
        headers: CUSTOMER_HEADER,
      }),
      endpoint("patch /brands/{id}", "Update a brand", "Rename a brand or change its timezone.", { path: `/brands/${BRAND}`, body: { name: "Northwind Roasters" }, headers: CUSTOMER_HEADER }),
      endpoint("delete /brands/{id}", "Delete a brand", "Deletes its channels, files and videos. Scheduled videos need force=true.", { path: `/brands/${BRAND}`, query: { force: "true" }, headers: CUSTOMER_HEADER }),
    ],
  },
  {
    id: "platform-usage",
    title: "Usage",
    about: "What you are billed for. Read it any time in the month.",
    endpoints: [
      endpoint("get /usage", "Retrieve usage", "Brands with a connected channel in the month, per customer. The month-end charge for extra accounts is made from these figures.", { path: "/usage", query: { month: "2027-01" } }),
    ],
  },
];

export const platformEvents = [
  { name: "channel.connected", when: "A customer connected a channel, or connected it again." },
  { name: "channel.needs_reconnect", when: "A channel's sign-in no longer works. Send a connect link with reconnect_channel_id." },
  { name: "channel.disconnected", when: "A channel was removed." },
];

export const platformEventPayload = `{
  "id": "3d9a4c1e-72b0-4e58-9c6f-1a8b5e0d7f24",
  "type": "channel.needs_reconnect",
  "created_at": "2027-01-20T14:03:11.000Z",
  "data": {
    "channel_id": "e4a2c7b9-1d36-4f58-8a0c-6b3d9e1f2a74",
    "social_set_id": "0b9e6d14-82a7-4c35-b1f0-3e7a5d9c2b68",
    "brand_id": "0b9e6d14-82a7-4c35-b1f0-3e7a5d9c2b68",
    "platform": "tiktok",
    "handle": "@northwindcoffee",
    "display_name": "Northwind Coffee",
    "customer": { "id": "7c1f0a52-3b8e-4f6d-9a21-5d0e8b4c1a37", "external_id": "user_8231" }
  }
}`;

export const platformFlow = `# 1. The user signs up on your product
curl -X POST ${"$"}API/customers -H "Authorization: Bearer ${"$"}PROFAILY_KEY" \\
  -d '{"external_id":"user_8231","name":"Northwind Coffee"}'

# 2. Give them a brand, acting for that customer
curl -X POST ${"$"}API/brands -H "Authorization: Bearer ${"$"}PROFAILY_KEY" \\
  -H "Profaily-Customer: CUSTOMER_ID" -d '{"name":"Northwind Coffee"}'

# 3. They choose Connect socials: send them to this link
curl -X POST ${"$"}API/customers/CUSTOMER_ID/connect-links -H "Authorization: Bearer ${"$"}PROFAILY_KEY" \\
  -d '{"brand_id":"BRAND_ID","return_url":"https://app.northwind.example/connected"}'

# 4. Publish for them with the usual calls, plus the header
curl -X POST ${"$"}API/posts -H "Authorization: Bearer ${"$"}PROFAILY_KEY" \\
  -H "Profaily-Customer: CUSTOMER_ID" -d '{...}'`;
