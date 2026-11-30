import { describe, expect, it } from "vitest";

import { alternates, localize } from "@/lib/locales";

// Every address of the archive names its language (docs/architecture.md, D20):
// a portal page as its first segment, a game's page right after its slug.

describe("a link in a language", () => {
  it.each([
    ["/privacy", "ru", "/ru/privacy"],
    ["/", "de", "/de"],
    ["/valheim/tools/wind", "es", "/valheim/es/tools/wind"],
    ["/no-mans-sky", "ru", "/no-mans-sky/ru"],
    ["/valheim/de/tools/wind", "ru", "/valheim/de/tools/wind"],
    ["/en/terms", "ru", "/en/terms"],
    ["#top", "ru", "#top"],
    ["https://store.steampowered.com/", "ru", "https://store.steampowered.com/"],
  ] as const)("%s in %s is %s", (href, lang, expected) => {
    const link = localize(href, lang);

    expect(link).toEqual(expected);
  });
});

describe("a portal page's addresses", () => {
  it("names its own language as canonical and English as x-default", () => {
    const addresses = alternates("en", "/credits");

    expect(addresses.canonical).toEqual("/en/credits");
    expect(addresses.languages["x-default"]).toEqual("/en/credits");
  });
});
