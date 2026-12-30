"use client";

import { useEffect } from "react";

/** The three old report pages are tabs of one page now. Bookmarks to them still work. */
export default function MovedTo({ tab }: { tab: string }) {
  const address = `/admin/#${tab}`;
  useEffect(() => window.location.replace(address), [address]);
  return (
    <main style={{ padding: "3rem 1.5rem" }}>
      <a href={address}>The reports are on one page now</a>
    </main>
  );
}
