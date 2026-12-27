import type { Metadata } from "next";
import Link from "next/link";
import TopNav from "../../components/topNav";
import Moved from "./moved";

/* The docs are now part of the guides. This page keeps old links working. */
export const metadata: Metadata = {
  title: "The docs are now in Guides",
  alternates: { canonical: "/guides/" },
  robots: { index: false, follow: true },
};

export default function DocsMovedPage() {
  return (
    <div className="site-shell">
      <Moved />
      <TopNav brandLabel="StageFlo" />
      <main className="page-main">
        <section className="hero">
          <h1>The docs are now in Guides</h1>
          <div className="cta-row">
            <Link className="button button-primary" href="/guides/">Guides</Link>
            <Link className="button button-secondary" href="/guides/fix-a-problem/">Fix a problem</Link>
            <Link className="button button-secondary" href="/guides/all-settings/">All settings</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
