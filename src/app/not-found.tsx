import type { Metadata } from "next";
import Link from "next/link";
import TopNav from "./components/topNav";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="site-shell">
      <TopNav brandLabel="StageFlo" />
      <main className="page-main">
        <section className="hero">
          <h1>This page isn&rsquo;t in the plan</h1>
          <p className="lead">The link may be old, or the address may have a typo.</p>
          <div className="cta-row">
            <Link className="button button-primary" href="/">Go to the home page</Link>
            <Link className="button button-secondary" href="/guides/">Step-by-step guides</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
