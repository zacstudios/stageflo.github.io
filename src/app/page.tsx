import type { Metadata } from "next";
import Link from "next/link";
import Console from "./home/console";
import Phones from "./home/phones";
import { ClaudePoster, OfflinePoster, PlanPoster, QuickTextPoster, SearchPoster, VisualsPoster } from "./home/posters";
import Qr from "./home/qr";
import Voice from "./home/voice";
import "./home/fonts.css";
import styles from "./home/home.module.css";
import FreeSpotsCounter from "./components/freeSpotsCounter";
import GatedDownloadLink from "./components/gatedDownloadLink";
import { ByDevice, PhoneLink } from "./components/phoneLink";
import NdiCredit from "./components/ndiCredit";
import TopNav from "./components/topNav";
import ZacLogo from "./components/zacLogo";
import {
  CURRENT_VERSION,
  MAC_ARM64_DOWNLOAD_URL,
  MAC_X64_DOWNLOAD_URL,
  WINDOWS_DOWNLOAD_URL,
  readLatestMacReleaseManifest,
  readLatestReleaseManifest,
  toMacDmgUrl,
  toWindowsSetupUrl,
} from "./lib/downloads";

const appScreenshots = ["operator-workspace", "slide-editor", "projector-stage", "stage-display"];

export const metadata: Metadata = {
  title: "StageFlo | Multilingual Worship Presentation Software",
  description:
    "Free multilingual worship presentation software for churches. Run songs, Bible verses, media, and bilingual slides in English, Malayalam, Hindi, Tamil, Telugu, and more.",
  keywords: [
    "multilingual worship presentation software",
    "multilingual church presentation software",
    "bilingual worship slides",
    "multi language worship software",
    "international church presentation software",
    "diaspora church worship software",
    "Indian church presentation software",
    "Indian worship presentation software",
    "Malayalam worship software",
    "Hindi worship software",
    "Tamil worship software",
    "Telugu worship software",
    "worship presentation software",
    "church presentation software",
    "free worship software",
    "lyric projection software",
    "ProPresenter alternative",
    "EasyWorship alternative",
    "OpenLP alternative",
    "Bible presentation software",
    "stage display software",
    "OBS lower thirds worship",
    "multilingual worship software",
    "offline worship software",
    "church software Mac",
    "church software Windows",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "StageFlo | Multilingual Worship Presentation Software",
    description:
      "Run worship slides in English, Malayalam, Hindi, Tamil, Telugu, and more — one free app for songs, scripture, media, stage display, and livestreams.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "StageFlo | Free Worship Presentation Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StageFlo | Multilingual Worship Presentation Software",
    description:
      "Run worship slides in English, Malayalam, Hindi, Tamil, Telugu, and more — one free app for songs, scripture, media, stage display, and livestreams.",
    images: ["/og-image.png"],
  },
};

/** People whose ideas and feedback shaped StageFlo. */
const THANKS = [
  "James Zachariah",
  "Pastor Saji Samuel",
  "Binu",
  "Henry Joe",
  "Alvin Babu",
  "Titus Paul",
  "Benjoseph Saji",
  "Liju Kaichirayil",
  "Joel Alex",
  "Sam John",
  "Binesh Thomas",
  "Biju George",
  "Joshua Koshy",
];

export default async function Home() {
  const [macManifest, windowsManifest] = await Promise.all([
    readLatestMacReleaseManifest(),
    readLatestReleaseManifest("latest.yml"),
  ]);

  const latestMac = macManifest ?? {
    version: CURRENT_VERSION,
    arm64Url: MAC_ARM64_DOWNLOAD_URL,
    x64Url: MAC_X64_DOWNLOAD_URL,
  };
  const latestMacArm64DownloadUrl = toMacDmgUrl(latestMac.arm64Url, latestMac.version, "arm64");
  const latestMacX64DownloadUrl = toMacDmgUrl(latestMac.x64Url, latestMac.version, "x64");
  const latestWindows = windowsManifest ?? {
    version: CURRENT_VERSION,
    url: WINDOWS_DOWNLOAD_URL,
  };
  const latestWindowsDownloadUrl = toWindowsSetupUrl(latestWindows.url, latestWindows.version);

  const softwareAppStructuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StageFlo",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "macOS, Windows",
    description:
      "Free for now. Multilingual worship presentation software. Run worship lyrics, Bible verses, media, stage display, and bilingual slides from one fast workflow.",
    featureList: [
      "Voice to verse: finds Bible verses from the sermon as it is spoken",
      "AI assistant through the Claude desktop app",
      "Quick text on every screen",
      "Osee GoStream lower thirds",
      "Worship lyrics presentation",
      "Bible verse projection",
      "Multilingual church worship slides",
      "Malayalam, Hindi, Tamil, Telugu, and global language support",
      "Bilingual lyrics and scripture",
      "Multi-screen projector and stage display",
      "OBS lower-thirds output",
      "Offline AI semantic search",
      "Remote stage view",
      "Multilingual worship slides",
      "Audio-reactive live visuals",
      "Visualizer background mixing",
      "Order-of-service plan sections and templates",
      "Per-output looks and per-screen stage layouts",
      "Guided multi-screen output setup",
      "Section timing, notes, and printable service plans",
    ],
    screenshot: appScreenshots.map((name) => `https://stageflo.app/screenshots/${name}.png`),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/LimitedAvailability",
      description: "Free for now. Paid plans are coming. The first 100 places, which stay free for life, are taken.",
    },
    url: "https://stageflo.app/",
    downloadUrl: [latestMacArm64DownloadUrl, latestMacX64DownloadUrl, latestWindowsDownloadUrl],
    softwareVersion: CURRENT_VERSION,
    author: {
      "@type": "Organization",
      name: "Zac Studios",
      url: "https://stageflo.app/",
    },
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is StageFlo free?",
        acceptedAnswer: { "@type": "Answer", text: "Yes, for now, with no locked features and no account needed for core use. Paid plans are coming. The first 100 places, which stay free for life, are taken." },
      },
      {
        "@type": "Question",
        name: "Which computers does it run on?",
        acceptedAnswer: { "@type": "Answer", text: "Macs (Apple Silicon and Intel) and Windows 10 or 11." },
      },
      {
        "@type": "Question",
        name: "Does it work without internet?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. Slides, songs, Bibles, AI search and Voice to verse all run on your computer. Voice to verse needs one download per language first." },
      },
      {
        "@type": "Question",
        name: "How does Voice to verse work?",
        acceptedAnswer: { "@type": "Answer", text: "StageFlo listens through a microphone and lists the verses the preacher names or reads, in English, Malayalam, Hindi, Telugu, Tamil, Kannada or Marathi. In English and Malayalam it also suggests verses that are retold. You choose what to show. If you add your own Claude, OpenAI or Gemini key, cloud AI can find more of the verses said in the preacher's own words. That is off until you turn it on, sends the words but never the sound, and the AI company charges you for use." },
      },
      {
        "@type": "Question",
        name: "Which languages can I use?",
        acceptedAnswer: { "@type": "Answer", text: "English, Malayalam, Hindi, Tamil, Telugu, Kannada, Marathi and more, side by side. Each screen can show different languages." },
      },
      {
        "@type": "Question",
        name: "Is it a good fit for Indian and diaspora churches?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. Malayalam, Hindi, Tamil, Telugu, Kannada and Marathi sit beside English in lyrics, Bible verses, the stage display and livestream lower thirds." },
      },
      {
        "@type": "Question",
        name: "How do phones connect?",
        acceptedAnswer: { "@type": "Answer", text: "Scan one QR code. It works on the church Wi-Fi, or over the internet with a secure stageflo.app link, and needs no account or router setup." },
      },
      {
        "@type": "Question",
        name: "Does it work with OBS and video switchers?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. StageFlo sends lower thirds with song titles, speaker names and lyrics to OBS, NDI and Osee GoStream switchers." },
      },
      {
        "@type": "Question",
        name: "Is it an alternative to ProPresenter, EasyWorship or OpenLP?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. It covers songs, scripture, media, stage display and livestream output in one app for Mac and Windows, built around services in more than one language." },
      },
    ],
  };

  return (
    <div className="site-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareAppStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      <TopNav
        brandLabel="StageFlo"
        brandHref="#home"
      />

      <main className={styles.main}>
        <section className={styles.hero} id="home">
          <div>
            <h1>Worship slides in every language your church sings</h1>
            <p>It hears the sermon and finds the verse. Your operator decides what goes live.</p>
            <div className={styles.actions}>
              <ByDevice phone={<PhoneLink />}>
                <GatedDownloadLink
                  className="button button-primary"
                  href={latestMacArm64DownloadUrl}
                  source="desktop"
                  formTitle="Download StageFlo for macOS (Apple Silicon)"
                >
                  Download for Mac
                </GatedDownloadLink>
                <GatedDownloadLink
                  className="button button-secondary"
                  href={latestWindowsDownloadUrl}
                  source="desktop"
                  formTitle="Download StageFlo for Windows"
                >
                  Download for Windows
                </GatedDownloadLink>
              </ByDevice>
            </div>
            <p className={styles.small}>
              <ByDevice phone="Free for now. For Mac and Windows computers.">
                Free for now. Intel Mac?{" "}
                <GatedDownloadLink
                  className="download-gate-inline-link"
                  href={latestMacX64DownloadUrl}
                  source="desktop"
                  formTitle="Download StageFlo for macOS (Intel)"
                >
                  Get the Intel version
                </GatedDownloadLink>
              </ByDevice>
            </p>
          </div>
          <Console />
        </section>

        <section className={styles.section} id="voice-to-verse">
          <h2>The preacher says it, and the verse is ready</h2>
          <p className={styles.note}>
            In English, Malayalam, Hindi, Telugu, Tamil, Kannada and Marathi. Sound stays on your computer, and you choose what goes live.
          </p>
          <Voice />
          <div className={styles.more}>
            <Link className="button button-secondary" href="/guides/voice-to-verse/">See how it works</Link>
          </div>
        </section>

        <section className={styles.section} id="features">
          <h2>Less to run on Sunday morning</h2>
          <div className={styles.posters}>
            <article className={`${styles.poster} ${styles.narrow}`} id="ai-search">
              <h3>Search by meaning, not exact words</h3>
              <SearchPoster />
            </article>
            <article className={`${styles.poster} ${styles.wide}`}>
              <h3>Plan once, reuse it every week</h3>
              <PlanPoster />
            </article>
            <article className={`${styles.poster} ${styles.wide}`} id="live-visuals">
              <h3>Backgrounds that move with the music</h3>
              <VisualsPoster />
            </article>
            <article className={`${styles.poster} ${styles.narrow}`}>
              <h3>No internet? The service goes on</h3>
              <OfflinePoster />
            </article>
            <article className={`${styles.poster} ${styles.narrow}`} id="ai-assistant">
              <h3>Ask Claude to build the plan</h3>
              <ClaudePoster />
            </article>
            <article className={`${styles.poster} ${styles.wide}`}>
              <h3>Any words on screen in seconds</h3>
              <QuickTextPoster />
            </article>
          </div>
        </section>

        <div className={styles.more} id="whats-new">
          <Link className="button button-secondary" href="/guides/">Step-by-step guides</Link>
          <Link className="button button-secondary" href="/guides/whats-new/">What&rsquo;s new in {latestMac.version}</Link>
        </div>

        <section className={styles.section} id="remote-stage">
          <div className={styles.scan}>
            <h2>One QR code puts the whole team in step</h2>
            <Qr />
          </div>
          <Phones />
        </section>

        <section className={styles.section} id="screenshots">
          <h2>The whole service on one screen</h2>
          <picture className={styles.shot} style={{ display: "block" }}>
            <source media="(max-width: 640px)" srcSet="/home/plan-crop.webp" width={992} height={600} />
            <img
              src="/home/plan.webp"
              alt="StageFlo workspace with the Bible library, the service plan and the live preview."
              width={2000}
              height={1222}
              loading="lazy"
            />
          </picture>
        </section>

        <section className={`${styles.section} ${styles.ask}`} id="faq">
          <h2>Questions churches ask</h2>
          <div className={styles.faq}>
            {faqStructuredData.mainEntity.map((item) => (
              <details key={item.name}>
                <summary>{item.name}</summary>
                <p>{item.acceptedAnswer.text}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.thanks}`} id="thanks">
          <div>
            <h2>Shaped by the people who use it</h2>
            <p>Thank you to God, and to everyone who shared ideas and feedback.</p>
          </div>
          <ul>
            {THANKS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>

        <section className={styles.download}>
          <div>
            <h2>Ready for this Sunday</h2>
            <p>Free for now. Paid plans are coming.</p>
            <div className={styles.actions}>
              <ByDevice phone={<PhoneLink />}>
                <GatedDownloadLink
                  className="button button-primary"
                  href={latestMacArm64DownloadUrl}
                  source="desktop"
                  formTitle="Download StageFlo for macOS (Apple Silicon)"
                >
                  Download for Mac
                </GatedDownloadLink>
                <GatedDownloadLink
                  className="button button-secondary"
                  href={latestWindowsDownloadUrl}
                  source="desktop"
                  formTitle="Download StageFlo for Windows"
                >
                  Download for Windows
                </GatedDownloadLink>
              </ByDevice>
            </div>
          </div>
          <FreeSpotsCounter />
        </section>
      </main>

      <footer>
        <div className="footer-company">
          <ZacLogo />
          <p>StageFlo by Zac Studios</p>
        </div>
        <small>
          <a href="/feedback/">Feedback</a>
          {" · "}
          <Link href="/guides/">Guides</Link>
          {" · "}
          <Link href="/guides/fix-a-problem/">Fix a problem</Link>
          {" · "}
          <Link href="/supporters/">Supporters</Link>
          {" · "}
          <a href="https://github.com/zacstudios/Stageflo.app" target="_blank" rel="noopener noreferrer">GitHub</a>
          {" · "}
          <a href="https://github.com/zacstudios/stageflo.github.io/releases/tag/bibles-1" target="_blank" rel="noopener noreferrer">Bible text credits</a>
          {" · "}
          <a href="mailto:zac@stageflo.app">zac@stageflo.app</a>
        </small>
        <NdiCredit className="footer-credit" />
      </footer>
    </div>
  );
}
