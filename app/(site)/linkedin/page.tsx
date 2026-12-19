import { notFound } from "next/navigation";
import { PlatformPage } from "@/components/templates/PlatformPage";
import { LINKEDIN_LIVE } from "@/content/channels";
import { platforms } from "@/content/platforms";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(platforms.linkedin.meta);

/** Dark until launch day: the page does not exist (404) unless NEXT_PUBLIC_LINKEDIN_LIVE=1 was set at build time. */
export default function Page() {
  if (!LINKEDIN_LIVE) notFound();
  return <PlatformPage content={platforms.linkedin} />;
}
