import type { Metadata } from "next";
import Link from "next/link";
import TopNav from "../components/topNav";
import { GUIDE_GROUPS, guides } from "./guides";
import spots from "./spots.json";
import { VIDEO_PLAYLIST } from "./videos";
import styles from "./guides.module.css";

export const metadata: Metadata = {
  title: "StageFlo Guides | Step by step",
  description:
    "Step-by-step guides for StageFlo, with a picture of every step: screens, looks, service plans, the team's phones, livestreaming and your library.",
  alternates: { canonical: "/guides/" },
  openGraph: {
    title: "StageFlo Guides | Step by step",
    description: "Step-by-step guides for StageFlo, with a picture of every step.",
    url: "/guides/",
    type: "website",
  },
};

const marks = spots as unknown as Record<string, { boxes: number[][] }>;

/** Which part of the picture the small cover shows: the highlighted one. */
const coverFocus = (name: string) => {
  const box = marks[name]?.boxes[0];
  return box ? `${(box[0] + box[2]) / 2}% ${(box[1] + box[3]) / 2}%` : undefined;
};

export default function GuidesPage() {
  return (
    <div className="site-shell">
      <TopNav
        brandLabel="StageFlo Guides"
      />
      <main className={styles.main}>
        <header className={styles.header}>
          <span className={styles.where}>StageFlo · Guides</span>
          <h1 className={styles.title}>Step by step</h1>
          <p className={styles.lede}>
            Watch each one play, then follow along.
          </p>
          <div className={styles.more}>
            <Link className="button button-secondary" href="/guides/fix-a-problem/">Fix a problem</Link>
            <Link className="button button-secondary" href="/guides/whats-new/">What&rsquo;s new</Link>
            <Link className="button button-secondary" href="/guides/all-settings/">All settings</Link>
            <a className="button button-secondary" href={VIDEO_PLAYLIST} target="_blank" rel="noopener noreferrer">Videos ↗</a>
          </div>
        </header>

        {GUIDE_GROUPS.map((group) => (
          <section key={group} className={styles.group}>
            <h2>{group}</h2>
            <div className={styles.cards}>
              {guides
                .filter((guide) => guide.group === group)
                .map((guide) => {
                  return (
                    <Link key={guide.slug} href={`/guides/${guide.slug}/`} className={styles.card}>
                      {/* A small picture from one of the guide's steps. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/guides/${guide.slug}/${guide.cover}.png`} alt="" loading="lazy" style={{ objectPosition: coverFocus(`${guide.slug}/${guide.cover}`) }} />
                      <div>
                        <h3>{guide.title}</h3>
                        <p>{guide.summary}</p>
                      </div>
                    </Link>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
