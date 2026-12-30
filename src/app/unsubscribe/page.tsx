import type { Metadata } from "next";
import TopNav from "../components/topNav";
import UnsubscribeCard from "./unsubscribeCard";

export const metadata: Metadata = {
  title: "Stop StageFlo Emails",
  description: "Unsubscribe from StageFlo emails.",
  robots: { index: false, follow: false },
};

export default function Unsubscribe() {
  return (
    <div className="site-shell feedback-page">
      <TopNav brandLabel="StageFlo" />
      <main className="feedback-main">
        <UnsubscribeCard />
      </main>
    </div>
  );
}
