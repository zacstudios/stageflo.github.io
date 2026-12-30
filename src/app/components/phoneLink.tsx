"use client";

import { useOnPhone } from "../lib/phone";
import GatedDownloadLink from "./gatedDownloadLink";

/** Shows `phone` on phones and tablets, and the rest on computers. */
export function ByDevice({ phone, children }: { phone: React.ReactNode; children: React.ReactNode }) {
  return useOnPhone() ? phone : children;
}

/**
 * The one button for phones. The email it sends has every version, because which one the church
 * needs is easier to tell at the computer than on a phone somewhere else.
 */
export function PhoneLink() {
  return (
    <GatedDownloadLink
      className="button button-primary"
      href="https://stageflo.app/get/"
      source="desktop"
      formTitle="Get StageFlo"
    >
      Email me the link
    </GatedDownloadLink>
  );
}
