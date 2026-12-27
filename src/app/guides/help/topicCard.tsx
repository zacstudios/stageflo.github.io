import Link from "next/link";
import type { ReactNode } from "react";
import { guideBySlug } from "../guides";
import styles from "./help.module.css";
import { sectionVisuals } from "./sectionVisuals";
import { topicGuides } from "./topicGuides";
import VisualGuide from "./visualGuide";

/** One folded topic: its animated guides first, then the detail. */
export default function TopicCard({ id, title, open, children }: { id?: string; title: string; open?: boolean; children: ReactNode }) {
  const related = (id ? topicGuides[id] ?? [] : []).map(guideBySlug).filter((guide) => guide !== undefined);
  const visual = id ? sectionVisuals[id] : undefined;
  return (
    <details id={id} className={styles.topic} open={open}>
      <summary>{title}</summary>
      <div className={styles.topicBody}>
        {related.length > 0 ? (
          <p className={styles.guideLinks}>
            {related.map((guide) => (
              <Link key={guide.slug} href={`/guides/${guide.slug}/`}>
                ▶ {guide.title}
              </Link>
            ))}
          </p>
        ) : null}
        {visual ? <VisualGuide {...visual} /> : null}
        {children}
      </div>
    </details>
  );
}
