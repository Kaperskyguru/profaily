import { loadChangelog } from "./load";

export type { ChangelogEntry } from "./load";

/** changelog/*.md, newest first. A new entry needs nothing registered: add the file. */
export const changelog = loadChangelog();

export const changelogEntries = Object.fromEntries(changelog.map((e) => [e.slug, e]));
