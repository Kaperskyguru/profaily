/**
 * Addresses Google asks for that have no page here, and where each one goes.
 * next.config.js turns these into permanent redirects.
 *
 * API_ROOTS: /developers prints endpoint paths ("/posts/{id}"), and Google
 * requests them as pages of this site. They live on api.useprofaily.com, so the
 * reference is the right answer. The page's build fails if a new endpoint's
 * first segment is missing from this list.
 */
const API_ROOTS = ["account", "brands", "calendar", "campaigns", "customers", "media", "posts", "usage"];

/** Pages that were live before the Next.js site and came down. */
const MOVED = {
  "/tools": "/features",
  "/tools/:path*": "/features",
  "/blog/one-video-four-platforms": "/blog/post-to-tiktok-reels-shorts-at-the-same-time",
  "/blog/short-form-video-approval-workflow": "/blog/how-to-get-client-approval-on-videos-before-they-post",
  "/blog/short-form-video-publishing-workflow": "/blog/consistent-video-posting-schedule",
  "/blog/short-form-video-measurement": "/feature-content-intelligence",
  "/blog/turn-video-comments-into-leads": "/feature-conversation-automation",
};

module.exports = { API_ROOTS, MOVED };
