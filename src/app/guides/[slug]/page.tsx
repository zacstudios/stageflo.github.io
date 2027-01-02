import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import NdiCredit from "../../components/ndiCredit";
import TopNav from "../../components/topNav";
import { guideBySlug, guides } from "../guides";
import GuidePlayer, { type Box } from "../guidePlayer";
import GuideVideo from "../guideVideo";
import images from "../images.json";
import RichText from "../richText";
import spots from "../spots.json";
import { guideVideos } from "../videos";
import styles from "../guides.module.css";

// Only the guides listed in guides.ts exist; others are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  const title = `${guide.title} | StageFlo Guides`;
  return {
    title,
    description: guide.summary,
    alternates: { canonical: `/guides/${guide.slug}/` },
    openGraph: { title, description: guide.summary, url: `/guides/${guide.slug}/`, type: "article" },
  };
}

const sizes = images as Record<string, { width: number; height: number }>;
const marks = spots as unknown as Record<string, { boxes: Box[]; kind: "tap" | "look" }>;

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  const index = guides.indexOf(guide);
  const previous = guides[index - 1];
  const next = guides[index + 1];
  const video = guideVideos[guide.slug];

  return (
    <div className="site-shell">
      <TopNav
        brandLabel="StageFlo Guides"
      />
      <main className={styles.main}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/guides/">Guides</Link> · {guide.group}
        </nav>

        <header className={styles.header}>
          <span className={styles.where}>{guide.where}</span>
          <h1 className={styles.title}>{guide.title}</h1>
          <p className={styles.lede}>
            <RichText text={guide.lede} />
          </p>
        </header>

        <GuidePlayer
          title={guide.title}
          steps={guide.steps.map((step) => {
            const name = `${guide.slug}/${step.image}`;
            return {
              title: step.title,
              src: `/guides/${name}.png`,
              ...(sizes[name] ?? { width: 1200, height: 800 }),
              boxes: marks[name]?.boxes ?? [],
              kind: marks[name]?.kind ?? "look",
            };
          })}
        />

        {video ? <GuideVideo video={video} cover={`/guides/videos/${guide.slug}.jpg`} /> : null}

        {guide.before ? (
          <section className={styles.before}>
            <h2>{guide.before.title}</h2>
            <ul>
              {guide.before.items.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <h2 className={styles.follow}>Follow along</h2>
        <ol className={styles.steps}>
          {guide.steps.map((step) => {
            const size = sizes[`${guide.slug}/${step.image}`] ?? { width: 1200, height: 800 };
            return (
              <li key={step.image} className={styles.step}>
                <div className={styles.stepHead}>
                  <h3>{step.title}</h3>
                </div>
                <p className={styles.text}>
                  <RichText text={step.text} />
                </p>
                <figure className={styles.figure}>
                  <Image
                    src={`/guides/${guide.slug}/${step.image}.png`}
                    alt={step.alt}
                    width={size.width}
                    height={size.height}
                    style={{ width: Math.min(size.width / 2, 736), height: "auto" }}
                    loading="lazy"
                  />
                </figure>
                {step.choices ? (
                  <div className={styles.choices}>
                    {step.choices.map((choice) => {
                      // Steps to follow are numbered; a plain list is not.
                      const List = choice.links ? "ol" : "ul";
                      return (
                        <details key={choice.title}>
                          <summary>{choice.title}</summary>
                          <List>
                            {choice.items.map((item) => (
                              <li key={item}>
                                <RichText text={item} />
                              </li>
                            ))}
                          </List>
                          {choice.links?.map((link) => (
                            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                              {link.label} ↗
                            </a>
                          ))}
                        </details>
                      );
                    })}
                  </div>
                ) : null}
                {step.tip ? (
                  <div className={styles.tip}>
                    <RichText text={step.tip} />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>

        {guide.footer ? (
          <p className={styles.footer}>
            <RichText text={guide.footer} /> The pictures use example content.
          </p>
        ) : (
          <p className={styles.footer}>The pictures use example content.</p>
        )}

        {JSON.stringify(guide).includes("NDI") ? <NdiCredit className={styles.credit} /> : null}

        <nav className={styles.next} aria-label="More guides">
          {previous ? <Link href={`/guides/${previous.slug}/`}>← {previous.title}</Link> : <span />}
          {next ? <Link href={`/guides/${next.slug}/`}>{next.title} →</Link> : <Link href="/guides/">All guides →</Link>}
        </nav>
      </main>
    </div>
  );
}
