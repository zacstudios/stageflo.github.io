import type { Metadata } from "next";
import Link from "next/link";
import NdiCredit from "../../components/ndiCredit";
import TopNav from "../../components/topNav";
import "../../home/fonts.css";
import homeStyles from "../../home/home.module.css";
import Voice from "../../home/voice";
import guideStyles from "../guides.module.css";
import styles from "../help/help.module.css";
import TopicCard from "../help/topicCard";
import { releases } from "./releases";

const title = `What's New in ${releases[0].version} | StageFlo Guides`;
const description = "What changed in each StageFlo release, newest first.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/whats-new/" },
  openGraph: { title, description, url: "/guides/whats-new/", type: "article" },
};

export default function WhatsNewPage() {
  return (
    <div className="site-shell">
      <TopNav brandLabel="StageFlo Guides" />
      <main className={`${guideStyles.main} ${homeStyles.main}`}>
        <nav className={guideStyles.crumbs} aria-label="Breadcrumb">
          <Link href="/guides/">Guides</Link> · What&rsquo;s new
        </nav>
        <header className={guideStyles.header}>
          <h1 className={guideStyles.title}>What&rsquo;s new</h1>
          <p className={guideStyles.lede}>
            StageFlo now has the next verse ready while the preacher reads on. After an update you can also read this in the app,
            under Help → What&rsquo;s New.
          </p>
        </header>
        <Voice />
        <div className={guideStyles.more}>
          <Link className="button button-secondary" href="/guides/voice-to-verse/">Step-by-step guide</Link>
        </div>
        <div className={styles.topics}>
          {releases.map((release, index) => (
            <TopicCard key={release.version} title={release.version} open={index === 0}>
              {release.notes}
            </TopicCard>
          ))}
        </div>
        <p className={guideStyles.footer}>
          <NdiCredit />
        </p>
      </main>
    </div>
  );
}
