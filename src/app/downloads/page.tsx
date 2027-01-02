import type { Metadata } from "next";
import Link from "next/link";
import GatedDownloadLink from "../components/gatedDownloadLink";
import { ByDevice, PhoneLink } from "../components/phoneLink";
import TopNav from "../components/topNav";
import {
  CURRENT_VERSION,
  MAC_ARM64_DOWNLOAD_URL,
  MAC_X64_DOWNLOAD_URL,
  WINDOWS_DOWNLOAD_URL,
  readLatestMacReleaseManifest,
  readLatestReleaseManifest,
  resourceDownloadCards,
  toMacDmgUrl,
  toWindowsSetupUrl,
} from "../lib/downloads";

export const metadata: Metadata = {
  title: "Download StageFlo for Mac and Windows",
  description:
    "Download StageFlo, free multilingual worship presentation software for churches on macOS and Windows.",
  alternates: {
    canonical: "/downloads/",
  },
  openGraph: {
    title: "Download StageFlo for Mac and Windows",
    description:
      "Free multilingual worship presentation software for churches on macOS and Windows.",
    url: "/downloads/",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "StageFlo Downloads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Download StageFlo for Mac and Windows",
    description:
      "Free multilingual worship presentation software for churches on macOS and Windows.",
    images: ["/og-image.png"],
  },
};

export default async function DownloadsPage() {
  const [macManifest, windowsManifest] = await Promise.all([
    readLatestMacReleaseManifest(),
    readLatestReleaseManifest("latest.yml"),
  ]);

  const latestMac = macManifest ?? {
    version: CURRENT_VERSION,
    arm64Url: MAC_ARM64_DOWNLOAD_URL,
    x64Url: MAC_X64_DOWNLOAD_URL,
  };
  const latestWindows = windowsManifest ?? {
    version: CURRENT_VERSION,
    url: WINDOWS_DOWNLOAD_URL,
  };

  const latestMacArm64DownloadUrl = toMacDmgUrl(latestMac.arm64Url, latestMac.version, "arm64");
  const latestMacX64DownloadUrl = toMacDmgUrl(latestMac.x64Url, latestMac.version, "x64");
  const latestWindowsDownloadUrl = toWindowsSetupUrl(latestWindows.url, latestWindows.version);

  return (
    <div className="site-shell">
      <TopNav
        brandLabel="StageFlo"
      />

      <main className="page-main">
        <section className="hero downloads-hero" id="top">
          <h1>Download StageFlo</h1>
          <p className="lead">Worship presentation software for Mac and Windows, free for now.</p>
          </section>

        <section className="section-block" id="desktop">
          <ByDevice phone={<PhoneLink />}>
            <div className="install-grid downloads-platform-grid">
              <article className="install-card reveal download-feature-card">
                <h2>Mac</h2>
                <p>Apple menu, then About This Mac, shows which chip you have.</p>
                <div className="cta-row downloads-card-actions">
                  <GatedDownloadLink
                    className="button button-primary"
                    href={latestMacArm64DownloadUrl}
                    source="desktop"
                    formTitle="Download StageFlo for macOS (Apple Silicon)"
                  >
                    Apple Silicon (M1–M4)
                  </GatedDownloadLink>
                  <GatedDownloadLink
                    className="button button-secondary"
                    href={latestMacX64DownloadUrl}
                    source="desktop"
                    formTitle="Download StageFlo for macOS (Intel)"
                  >
                    Intel Mac
                  </GatedDownloadLink>
                </div>
                <p className="downloads-mac-help">
                  <Link className="download-gate-inline-link" href="/guides/fix-a-problem/#installation-troubleshooting">My Mac won’t open StageFlo</Link>
                </p>
              </article>
  
              <article className="install-card reveal download-feature-card">
                <h2>Windows</h2>
                <p>Windows 10 or 11.</p>
                <div className="cta-row downloads-card-actions">
                  <GatedDownloadLink
                    className="button button-primary"
                    href={latestWindowsDownloadUrl}
                    source="desktop"
                    formTitle="Download StageFlo for Windows"
                  >
                    Windows installer
                  </GatedDownloadLink>
                </div>
              </article>
            </div>
          </ByDevice>
        </section>

        <section className="install section-block" id="resources">
          <div className="section-head">
            <h2>Songs and Bibles to import</h2>
          </div>
          <div className="install-grid">
            {resourceDownloadCards.map((card) => (
              <article className="install-card reveal" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <a className="download-gate-inline-link" href={card.href} target="_blank" rel="noopener noreferrer">
                  {card.label}
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>StageFlo by Zac Studios</p>
        <small>
          <Link href="/privacy/">Privacy Policy</Link>
          {" • "}
          <a href="/updates/">Update Feed</a>
          {" • "}
          <a href="mailto:zac@stageflo.app">zac@stageflo.app</a>
        </small>
      </footer>
    </div>
  );
}
