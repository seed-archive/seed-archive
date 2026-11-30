import { describe, expect, it } from "vitest";

import { GAMES } from "@/lib/games";
import { LOCALES, PORTAL_PAGES, PUBLISHED } from "@/lib/languages";
import config from "../next.config";

// The portal is the domain's root: it sends a page without a language to the
// English one (D20), and hands each game's section to the game's own
// deployment (D3, D5).

async function redirects() {
  if (!config.redirects) throw new Error("next.config has no redirects");
  return config.redirects();
}

async function zoneRewrites() {
  if (!config.rewrites) throw new Error("next.config has no rewrites");
  const rewrites = await config.rewrites();
  if (Array.isArray(rewrites) || !rewrites.afterFiles) {
    throw new Error("next.config has no afterFiles rewrites");
  }
  return rewrites.afterFiles;
}

describe("the portal's redirects", () => {
  it.each(PORTAL_PAGES.map((page) => [page || "/"]))(
    "sends %s without a language to English, for good",
    async (source) => {
      const all = await redirects();

      const redirect = all.find((one) => one.source === source);
      const english = source === "/" ? "/en" : `/en${source}`;
      expect(redirect?.destination).toEqual(english);
      expect(redirect?.permanent).toEqual(true);
    },
  );

  it("sends a language the portal is not published in to English for now, never for good", async () => {
    const all = await redirects();

    const unpublished = LOCALES.filter((lang) => !PUBLISHED.includes(lang));
    expect(unpublished.length).toBeGreaterThan(0);
    for (const lang of unpublished) {
      const redirect = all.find((one) => one.source === `/${lang}/:path+`);
      expect(redirect?.destination, lang).toEqual("/en/:path+");
      expect(redirect?.permanent, lang).toEqual(false);
    }
  });
});

describe("the sections of the games", () => {
  it.each(GAMES.map((game) => [game.slug, game.zone]))(
    "hands every page of %s to its own deployment",
    async (slug, zone) => {
      const rewrites = await zoneRewrites();

      const pages = rewrites.find((one) => one.source === `/${slug}/:path+`);
      expect(pages?.destination).toEqual(`${zone}/${slug}/:path+`);
      const root = rewrites.find(
        (one) => one.source === `/${slug}` && !one.has,
      );
      expect(root?.destination).toEqual(`${zone}/${slug}`);
    },
  );
});
