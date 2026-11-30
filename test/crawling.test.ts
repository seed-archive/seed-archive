import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { GAMES } from "@/lib/games";
import { PORTAL_PAGES, PUBLISHED } from "@/lib/languages";

// robots.txt and the sitemap of the domain's root (docs/seo.md, Crawling and
// indexing). The base address is the local fallback: NEXT_PUBLIC_BASE_URL is
// not set in a test.
const BASE = "http://localhost:5001";

describe("robots.txt", () => {
  it("names the portal's sitemap and every game's", () => {
    const file = robots();

    expect(file.sitemap).toEqual([
      `${BASE}/sitemap.xml`,
      ...GAMES.map((game) => `${BASE}/${game.slug}/sitemap.xml`),
    ]);
  });

  it("keeps a reader's own likes out of search, in every language", () => {
    const file = robots();

    const rules = Array.isArray(file.rules) ? file.rules : [file.rules];
    expect(rules[0].disallow).toEqual([
      "/no-mans-sky/likes",
      "/no-mans-sky/*/likes",
    ]);
  });
});

describe("the portal's sitemap", () => {
  it("lists each page of the portal once a published language, with English as x-default", () => {
    const entries = sitemap();

    expect(entries.map((one) => one.url)).toEqual(
      PORTAL_PAGES.flatMap((page) =>
        PUBLISHED.map((lang) => `${BASE}/${lang}${page}`),
      ),
    );
    for (const entry of entries) {
      const path = entry.url.slice(`${BASE}/en`.length);
      expect(entry.alternates?.languages?.["x-default"]).toEqual(
        `${BASE}/en${path}`,
      );
    }
  });
});
