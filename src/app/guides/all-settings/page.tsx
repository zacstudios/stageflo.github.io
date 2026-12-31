import type { Metadata } from "next";
import Link from "next/link";
import NdiCredit from "../../components/ndiCredit";
import TopNav from "../../components/topNav";
import guideStyles from "../guides.module.css";
import styles from "../help/help.module.css";
import TopicCard from "../help/topicCard";
import TopicList from "../help/topicList";
import { topicGroups } from "./topics";

const title = "All Settings and Features | StageFlo Guides";
const description =
  "Every StageFlo setting and feature in detail: plans, songs, Bible, slides, screens, looks, stage layouts, timers, phones and hotkeys.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/all-settings/" },
  openGraph: { title, description, url: "/guides/all-settings/", type: "article" },
};

export default function AllSettingsPage() {
  return (
    <div className="site-shell">
      <TopNav brandLabel="StageFlo Guides" />
      <main className={guideStyles.main}>
        <nav className={guideStyles.crumbs} aria-label="Breadcrumb">
          <Link href="/guides/">Guides</Link> · All settings
        </nav>
        <header className={guideStyles.header}>
          <h1 className={guideStyles.title}>All settings and features</h1>
        </header>
        <TopicList label="What are you looking for?">
          {topicGroups.map((group) => (
            <section key={group.title} data-group className={styles.group}>
              <h2>{group.title}</h2>
              {group.topics.map((topic) => (
                <TopicCard key={topic.id} id={topic.id} title={topic.title}>
                  {topic.body}
                </TopicCard>
              ))}
            </section>
          ))}
        </TopicList>
        <p className={guideStyles.footer}>
          <NdiCredit />
        </p>
      </main>
    </div>
  );
}
