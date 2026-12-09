/**
 * Frames real app captures for the onboarding emails, the same way `yarn shot` frames them for the blog, and writes
 * them to public/assets/email/onboarding/<name>.jpg (served at https://useprofaily.com/assets/email/onboarding/...).
 *
 *   yarn email-shots
 *
 * Every capture is a real screenshot of the app on the demo account (scripts/capture/, light theme). The crops below
 * are in each capture's own pixels. No prices, no unapproved platforms, no placeholder or broken images.
 */
import fs from "node:fs";
import path from "node:path";
import { drawWindow, toJpeg } from "./shot";

type Crop = [number, number, number, number];
const SHOTS: Array<{ name: string; capture: string; crop: Crop }> = [
  { name: "team", capture: "ob-team.png", crop: [400, 80, 1760, 1440] },
  { name: "composer", capture: "ob-composer.png", crop: [0, 0, 2560, 1360] },
  { name: "review-link", capture: "ob-share-on.png", crop: [868, 530, 824, 562] },
  { name: "agents", capture: "ob-step-agents.png", crop: [739, 320, 1722, 1360] },
  { name: "calendar", capture: "ob-calendar-wide.png", crop: [672, 0, 1804, 1100] },
  { name: "connect", capture: "ob-new-2.png", crop: [739, 320, 1722, 1360] },
  { name: "audience", capture: "ob-step-audience.png", crop: [739, 320, 1722, 1360] },
  { name: "schedule", capture: "ob-schedule.png", crop: [670, 315, 1220, 970] },
];

const root = process.cwd();
const outDir = path.join(root, "public/assets/email/onboarding");
for (const s of SHOTS) {
  const capture = path.join(root, "captures", s.capture);
  if (!fs.existsSync(capture)) throw new Error(`Missing capture ${capture}`);
  const { png, tmp, screen } = drawWindow(root, capture, s.crop);
  toJpeg(png, path.join(outDir, `${s.name}.jpg`));
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`public/assets/email/onboarding/${s.name}.jpg  ${screen.outW}x${screen.outH}`);
}
