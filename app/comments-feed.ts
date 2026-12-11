// -----------------------------------------------------------------------------
// Per-post comments feed (RSS 2.0) at /comments/<slug>/feed.xml, so a reader
// can follow replies without giving the site an email address. It lives under
// /comments/, so it shares the thread's caching: the gateway skips it
// (isPurgeManaged), Site caches it for COMMENTS_CACHE_CONTROL, and a new or
// hidden comment purges the /comments/<slug> prefix, which covers this path.
// -----------------------------------------------------------------------------

import type { PostMeta } from "../src/lib/post-meta.mjs";
import type { CommentRow } from "./platform.ts";
import { commentFeedPath, commentRoutePath } from "./comments.ts";
import { escapeXml } from "./rss.ts";
import { absoluteUrl, siteName } from "./site.ts";

/** Newest comments kept in the feed; older ones stay on the comments page. */
export const COMMENT_FEED_LIMIT = 50;

function rfc822(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.valueOf()) ? iso : date.toUTCString();
}

export function buildCommentsFeedXml(post: PostMeta, rows: CommentRow[]): string {
  const visible = rows.filter((row) => !row.hidden);
  const byId = new Map(visible.map((row) => [row.id, row]));
  const items = [...visible]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id))
    .slice(0, COMMENT_FEED_LIMIT);

  const pageUrl = absoluteUrl(commentRoutePath(post.href));
  const feedUrl = absoluteUrl(commentFeedPath(post.href));
  const lastBuild = items[0]?.createdAt;

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(`Comments on ${post.title} · ${siteName}`)}</title>
    <link>${pageUrl}</link>
    <description>${escapeXml(`New comments and replies on “${post.title}”.`)}</description>
    <language>en</language>
${lastBuild ? `    <lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>\n` : ""}    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items
  .map((row) => {
    const parent = row.parentId ? byId.get(row.parentId) : undefined;
    const title = parent
      ? `${row.author} replied to ${parent.author}`
      : `${row.author} commented`;
    const link = `${pageUrl}#c-${row.id}`;
    return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${link}</link>
      <guid isPermaLink="false">${escapeXml(`${feedUrl}#${row.id}`)}</guid>
      <dc:creator>${escapeXml(row.author)}</dc:creator>
      <description>${escapeXml(row.bodyHtml)}</description>
      <pubDate>${rfc822(row.createdAt)}</pubDate>
    </item>`;
  })
  .join("\n")}
  </channel>
</rss>
`;
}
