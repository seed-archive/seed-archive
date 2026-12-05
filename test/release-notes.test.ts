import { describe, expect, it } from "vitest";

import { type Release, readReleases, releaseTitle } from "@/lib/releaseNotes";

// The release notes of the whole archive (docs/architecture.md, D16): every
// file in content/release-notes is read, merged and shown newest first.

function release(section: string, version?: string): Release {
  return {
    id: "x",
    section,
    date: new Date("14 November 2026 UTC"),
    day: "14 November 2026",
    version,
    intro: [],
    items: [],
  };
}

describe("the release notes", () => {
  it("reads every section's file, each release with a line a player reads and an anchor of its own", async () => {
    const releases = await readReleases();

    const sections = new Set(releases.map((one) => one.section));
    expect([...sections].sort()).toEqual([
      "No Man's Sky",
      "Seed Archive",
      "Valheim",
    ]);
    for (const one of releases) {
      expect(one.items.length, one.id).toBeGreaterThan(0);
    }
    const ids = releases.map((one) => one.id);
    expect(new Set(ids).size).toEqual(ids.length);
  });

  it("lists the newest release first", async () => {
    const releases = await readReleases();

    const times = releases.map((one) => one.date.getTime());
    const newestFirst = [...times].sort((a, b) => b - a);
    expect(times).toEqual(newestFirst);
  });

  it("keeps every release from the hard rules on to one entry of at most three lines", async () => {
    // docs/releases.md, What the release notes say: the owner's hard rules,
    // first kept by version 1.7.4.
    const FIRST_RULED = "1.7.4";
    const MOST_LINES = 3;
    const releases = await readReleases();

    const ruled = releases.filter(
      (one) =>
        one.version &&
        one.version.localeCompare(FIRST_RULED, "en", { numeric: true }) >= 0,
    );
    expect(ruled.map((one) => one.version)).toContain(FIRST_RULED);
    for (const one of ruled) {
      expect(one.section, one.id).toEqual("Seed Archive");
      expect(one.items.length, one.id).toBeLessThanOrEqual(MOST_LINES);
    }
    const versions = ruled.map((one) => one.version);
    expect(new Set(versions).size).toEqual(versions.length);
  });

  it.each([
    [release("No Man's Sky", "1.1"), "Seed Archive 1.1 · No Man's Sky"],
    [release("Seed Archive", "1.0"), "Seed Archive 1.0"],
    [release("Valheim"), "Valheim"],
  ])("titles a release by the archive's version: %#", (one, title) => {
    const heading = releaseTitle(one);

    expect(heading).toEqual(title);
  });
});
