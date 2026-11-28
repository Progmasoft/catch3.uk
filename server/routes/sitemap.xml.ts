// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { docPath } from "../../app/utils/docs";
import { localePrefixes, sitePages, siteUrl } from "../../app/utils/site";
import docPages from "../../content/docs/pages.json";

/**
 * The address of a page in a language, as its canonical link writes it: English has no prefix, and no address but
 * the home page ends with a slash.
 */
function address(prefix: (typeof localePrefixes)[number], page: string) {
  const path = prefix && page === "/" ? prefix : prefix + page;
  return siteUrl + (path.length > 1 ? path.replace(/\/$/, "") : path);
}

/**
 * Every page, the documents among them, in every language. The other languages of a page are named by its own
 * hreflang links, so the sitemap stays a plain urlset, which browsers show as XML.
 */
export default defineEventHandler((event) => {
  const entries = [...sitePages, ...docPages.map(docPath)].flatMap((page) =>
    localePrefixes.map((prefix) => `  <url>\n    <loc>${address(prefix, page)}</loc>\n  </url>`),
  );
  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`;
});
