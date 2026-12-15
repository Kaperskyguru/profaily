/**
 * Upload public/assets to the Cloudflare R2 bucket that serves the screenshots and
 * recordings (see ASSET_BASE in next.config.js). The bucket holds the contents of
 * public/assets at its root. Safe to run again: a file already there with the same
 * size and content hash is skipped.
 *
 *   R2_ACCOUNT_ID=… R2_ACCESS_KEY_ID=… R2_SECRET_ACCESS_KEY=… ASSETS_BUCKET=… yarn assets:upload [--dry-run] [subfolder]
 *
 * The token needs Object Read & Write on that one bucket. It is read from the
 * environment and never written anywhere.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const ROOT = join(process.cwd(), "public", "assets");
const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif",
  ".svg": "image/svg+xml", ".mp4": "video/mp4", ".webm": "video/webm", ".ico": "image/x-icon", ".json": "application/json",
};

const need = (name: string): string => {
  const v = process.env[name];
  if (!v) throw new Error(`${name} is not set.`);
  return v;
};

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const main = async () => {
  const args = process.argv.slice(2);
  const dry = args.includes("--dry-run");
  const sub = args.find((a) => !a.startsWith("--")) ?? "";
  const bucket = need("ASSETS_BUCKET");
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${need("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: need("R2_ACCESS_KEY_ID"), secretAccessKey: need("R2_SECRET_ACCESS_KEY") },
  });

  let sent = 0, skipped = 0, bytes = 0;
  for (const file of walk(join(ROOT, sub))) {
    const key = relative(ROOT, file).split(sep).join("/");
    const body = readFileSync(file);
    const md5 = createHash("md5").update(body).digest("hex");
    const type = TYPES[extname(file).toLowerCase()];
    if (!type) { console.log(`skip (unknown type) ${key}`); continue; }

    const there = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key })).catch((e) => {
      // Only "not there" means upload. A refused token or an outage must stop the run, not look like an empty bucket.
      if (e?.name === "NotFound" || e?.$metadata?.httpStatusCode === 404) return null;
      throw e;
    });
    if (there && there.ContentLength === body.length && there.ETag?.replace(/"/g, "") === md5) { skipped++; continue; }

    if (!dry) {
      await client.send(new PutObjectCommand({
        Bucket: bucket, Key: key, Body: body, ContentType: type,
        // The same policy the app server used for /assets: change a recording and its URL gets a new ?v=.
        CacheControl: "public, max-age=604800, stale-while-revalidate=86400",
      }));
    }
    sent++; bytes += body.length;
    console.log(`${dry ? "would upload" : "uploaded"} ${key}`);
  }
  console.log(`${dry ? "Would upload" : "Uploaded"} ${sent} files (${(bytes / 1048576).toFixed(1)} MB), ${skipped} already there.`);
};

main().catch((e) => { console.error((e as Error).message); process.exit(1); });
