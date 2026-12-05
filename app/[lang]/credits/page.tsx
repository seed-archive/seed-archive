import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { alternates, type LangProps, pageLang } from "@/lib/locales";

export async function generateMetadata(props: LangProps): Promise<Metadata> {
  return {
    title: "Credits — Seed Archive",
    alternates: alternates(await pageLang(props), "/credits"),
    description:
      "The players whose runs, streams and translations taught Seed Archive what its guides say.",
  };
}

// Thanks of the whole archive, one list, not split by game: a streamer plays
// many games (the owner, 2026-11-17). Released with Valheim's section.
// A game's guide links here with a plain <a>. Every link out is nofollow, so
// the archive's rank does not flow to them (the owner, 2026-11-18).
export default async function CreditsPage(props: LangProps) {
  const lang = await pageLang(props);
  return (
    <main className="page">
      <article className="legal">
        <h1>Credits</h1>
        <p>
          <strong>Who taught us?</strong> The players below: their runs and
          streams shaped what the guides say.
        </p>

        <p>
          <a
            href="https://www.twitch.tv/absurdianin"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            Absurdianin
          </a>
          , for Valheim: the speedrun and the reverse run are learned from his
          runs. He holds second place in the world, and we sincerely hope to
          see him first.
        </p>
        <p>
          <a
            href="https://www.twitch.tv/lexxrus85"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            LexxRus85
          </a>
          , for Valheim: a true hardcore player, who plays the no-death run.
        </p>
        <p>
          <a
            href="https://www.twitch.tv/disnof"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            Disnof
          </a>
          , for Valheim and RimWorld.
        </p>

        <h2>Translations</h2>
        <p>
          Oxygen Not Included names things in German and Spanish the way the
          players&apos; own translations do:
        </p>
        <p>
          Xandras, for{" "}
          <a
            href="https://steamcommunity.com/sharedfiles/filedetails/?id=929139073"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            German Translation [inkl. DLCs]
          </a>
          .
        </p>
        <p>
          Zerstrick, for{" "}
          <a
            href="https://steamcommunity.com/sharedfiles/filedetails/?id=1902735059"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            Traducción al Español 100% (2026) + TODOS LOS DLC
          </a>
          .
        </p>
      </article>
      <Footer lang={lang} />
    </main>
  );
}
