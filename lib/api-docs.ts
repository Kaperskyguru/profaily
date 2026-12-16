/**
 * Turns the API's own OpenAPI document into what the docs page draws: field
 * lists from the schemas, and the same request written in three languages.
 */
import spec from "@/content/api/openapi.json";
import platformSpec from "@/content/api/openapi-platform.json";
import responses from "@/content/api/responses.json";

export const API_BASE = "https://api.useprofaily.com/public/v1";
export const OPENAPI_URL = `${API_BASE}/openapi.json`;

type Schema = {
  type?: string | string[];
  properties?: Record<string, Schema>;
  required?: string[];
  items?: Schema;
  enum?: unknown[];
  const?: unknown;
  anyOf?: Schema[];
  additionalProperties?: Schema | boolean;
  maxLength?: number;
  maxItems?: number;
  minimum?: number;
  maximum?: number;
  format?: string;
  description?: string;
};

type Operation = {
  parameters?: Array<{ name: string; in: string; required?: boolean; schema: Schema; description?: string }>;
  requestBody?: { content: { "application/json": { schema: Schema } } };
  responses: Record<string, { content?: { "application/json": { schema: Schema } } }>;
  description: string;
};

export type Field = { name: string; type: string; required: boolean; help?: string; limits?: string; children?: Field[] };

/** What a field means, for the names that recur across the API. */
const HELP: Record<string, string> = {
  social_set_id: "The brand, from GET /brands.",
  social_set_ids: "One or more brands, comma separated.",
  media_ids: "Files from the library, in order. Only files with status ready.",
  media_id: "A file in the library.",
  channel_ids: "Destinations, from GET /brands/{id}/channels.",
  channel_id: "A connected channel.",
  channel_text: "A caption or title for single channels. The others use the video's.",
  platform_options: "Settings per platform, keyed by platform name.",
  post_id: "The video.",
  version: "The version you last read. Sent and outdated, the change is refused with POST_STALE.",
  caption: "The text published with the video.",
  title: "Required by YouTube.",
  tags: "Names of tags that exist in the brand.",
  scheduled_at: "ISO 8601 with an offset.",
  next_slot: "Use the brand's next open queue slot. Send this or scheduled_at, not both.",
  at: "When to send it. Now, if left out.",
  destination_id: "One channel's copy of a video, from GET /posts/{id}/status.",
  note: "What should change.",
  filename: "The file's name.",
  content_type: "video/mp4, video/quicktime, image/jpeg, image/png or image/webp.",
  size_bytes: "The exact size of the file.",
  sha256: "The file's SHA-256, in hex.",
  url: "A direct https link to the file, or a Google Drive, Dropbox or OneDrive link.",
  upload_url: "PUT the file's bytes here, with required_headers.",
  upload_session_id: "Send this to the complete endpoint.",
  cursor: "The next_cursor of the previous page.",
  next_cursor: "Pass as cursor to get the next page. null on the last one.",
  limit: "How many to return.",
  from: "Start of the window.",
  to: "End of the window.",
  q: "Text to look for.",
  plan_id: "From POST /campaigns/validate. Valid for 30 minutes.",
  spread: "Share rows without a time across this window.",
  allow_duplicates: "Also commit rows whose file is already used by another video.",
  answers: "Choices a platform requires for every row.",
  items: "One entry per video.",
  review_link: "A public page showing the video.",
  verdicts: "Whether each destination would accept the video.",
  confirmed: "false for a dry run.",
};

const typeName = (s: Schema): string => {
  if (s.anyOf) {
    const named = s.anyOf.filter((a) => a.type !== "null").map(typeName);
    const nullable = s.anyOf.some((a) => a.type === "null");
    return [...new Set(named)].join(" or ") + (nullable ? " or null" : "");
  }
  if (s.const !== undefined) return JSON.stringify(s.const);
  if (s.enum) return "enum";
  if (s.type === "array") return `array of ${s.items ? typeName(s.items) : "any"}`;
  if (Array.isArray(s.type)) return s.type.join(" or ");
  if (s.format === "uuid") return "uuid";
  if (s.format === "date-time") return "date-time";
  return s.type ?? "any";
};

const limitsOf = (s: Schema): string | undefined => {
  const inner = s.anyOf?.find((a) => a.type !== "null") ?? s;
  const values = inner.enum ?? inner.items?.enum;
  const parts = [
    values ? `One of ${values.join(", ")}` : null,
    inner.maxLength ? `Up to ${inner.maxLength.toLocaleString("en-US")} characters` : null,
    inner.maxItems ? `Up to ${inner.maxItems}` : null,
    inner.type === "integer" && inner.maximum && inner.maximum < 1e9 ? `${inner.minimum ?? 1} to ${inner.maximum}` : null,
  ].filter(Boolean);
  return parts.length ? parts.join(". ") + "." : undefined;
};

const childrenOf = (s: Schema): Field[] | undefined => {
  const inner = s.anyOf?.find((a) => a.type !== "null") ?? s;
  const object = inner.type === "array" ? inner.items : inner;
  if (!object?.properties) return undefined;
  return fieldsOf(object);
};

/** Names that mean one thing in a request and another in an answer. */
const USAGE_HELP: Record<string, string> = {
  used: "API calls made this month.",
  limit: "API calls allowed this month on the plan.",
  resets_at: "When the count goes back to zero.",
};

const fieldOf = (name: string, s: Schema, required: boolean): Field => {
  const children = childrenOf(s);
  return {
    name,
    type: typeName(s),
    required,
    help: s.description ?? HELP[name],
    limits: limitsOf(s),
    children: name === "usage" ? children?.map((c) => ({ ...c, help: USAGE_HELP[c.name] ?? c.help })) : children,
  };
};

const fieldsOf = (s: Schema): Field[] => Object.entries(s.properties ?? {}).map(([name, child]) => fieldOf(name, child, (s.required ?? []).includes(name)));

const operationOf = (method: string, path: string, platform = false): Operation => {
  const op = ((platform ? platformSpec : spec).paths as unknown as Record<string, Record<string, Operation>>)[path]?.[method];
  if (!op) throw new Error(`The OpenAPI file has no ${method} ${path}`);
  return op;
};

export const describeOperation = (method: string, path: string, platform = false) => {
  const op = operationOf(method, path, platform);
  const param = (where: string) =>
    (op.parameters ?? []).filter((p) => p.in === where).map((p) => ({ ...fieldOf(p.name, p.schema, Boolean(p.required)), help: p.description ?? HELP[p.name] }));
  const body = op.requestBody?.content["application/json"].schema;
  const ok = Object.entries(op.responses).find(([code]) => code !== "default");
  return {
    permission: op.description.match(/Needs the (\w+) permission/)?.[1] ?? (platform ? (op.description.startsWith("Needs a partner key") ? "partner" : "write") : "read"),
    path: param("path"),
    query: param("query"),
    body: body ? fieldsOf(body) : [],
    status: Number(ok?.[0] ?? 200),
    returns: ok?.[1].content ? fieldsOf(ok[1].content["application/json"].schema) : [],
  };
};

export const exampleResponse = (key: string): string => {
  const found = (responses as unknown as Record<string, { body: unknown }>)[key];
  if (!found) throw new Error(`No captured response for ${key}`);
  return JSON.stringify(found.body, null, 2);
};

/** What the platform file says a call answers; the backend checks each example against the live API. */
export const platformExample = (key: string): string => {
  const [method, path] = key.split(" ");
  const op = operationOf(method, path, true) as unknown as { responses: Record<string, { content?: { "application/json": { example: unknown } } }> };
  const ok = Object.entries(op.responses).find(([code]) => code !== "default")?.[1].content?.["application/json"];
  if (!ok) throw new Error(`No example for ${key}`);
  return JSON.stringify(ok.example, null, 2);
};

export type Request = { method: string; path: string; query?: Record<string, string>; body?: unknown; headers?: Record<string, string> };

const urlOf = ({ path, query }: Request) => {
  const search = Object.entries(query ?? {}).map(([k, v]) => `${k}=${v}`).join("&");
  return `${API_BASE}${path}${search ? `?${search}` : ""}`;
};

const indent = (text: string, by: string) => text.split("\n").join(`\n${by}`);

const python = (value: unknown): string =>
  JSON.stringify(value, null, 4).replace(/: true\b/g, ": True").replace(/: false\b/g, ": False").replace(/: null\b/g, ": None");

export const LANGUAGES = [
  { id: "curl", label: "cURL" },
  { id: "node", label: "Node.js" },
  { id: "python", label: "Python" },
] as const;

export const samples = (r: Request): Record<(typeof LANGUAGES)[number]["id"], string> => {
  const url = urlOf(r);
  const method = r.method.toUpperCase();

  const curl = [
    `curl ${method === "GET" ? "" : `-X ${method} `}"${url}"`,
    `  -H "Authorization: Bearer $PROFAILY_KEY"`,
    ...Object.entries(r.headers ?? {}).map(([k, v]) => `  -H "${k}: ${v}"`),
    ...(r.body ? [`  -H "Content-Type: application/json"`, `  -d '${indent(JSON.stringify(r.body, null, 2), "  ")}'`] : []),
  ].join(" \\\n");

  const node = [
    `const response = await fetch("${url}", {`,
    ...(method === "GET" ? [] : [`  method: "${method}",`]),
    `  headers: {`,
    `    Authorization: \`Bearer \${process.env.PROFAILY_KEY}\`,`,
    ...Object.entries(r.headers ?? {}).map(([k, v]) => `    "${k}": "${v}",`),
    ...(r.body ? [`    "Content-Type": "application/json",`] : []),
    `  },`,
    ...(r.body ? [`  body: JSON.stringify(${indent(JSON.stringify(r.body, null, 2), "  ")}),`] : []),
    `});`,
    `const data = await response.json();`,
  ].join("\n");

  const py = [
    `import os, requests`,
    ``,
    `response = requests.${method.toLowerCase()}(`,
    `    "${url}",`,
    `    headers={"Authorization": f"Bearer {os.environ['PROFAILY_KEY']}"${Object.entries(r.headers ?? {}).map(([k, v]) => `, "${k}": "${v}"`).join("")}},`,
    ...(r.body ? [`    json=${indent(python(r.body), "    ")},`] : []),
    `)`,
    `data = response.json()`,
  ].join("\n");

  return { curl, node, python: py };
};
