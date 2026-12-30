import type { Metadata } from "next";
import TopNav from "../components/topNav";
import {
  CURRENT_VERSION,
  MAC_ARM64_DOWNLOAD_URL,
  MAC_X64_DOWNLOAD_URL,
  WINDOWS_DOWNLOAD_URL,
  readLatestMacReleaseManifest,
  readLatestReleaseManifest,
  toMacDmgUrl,
  toWindowsSetupUrl,
} from "../lib/downloads";
import GetCard from "./getCard";

export const metadata: Metadata = {
  title: "Your StageFlo Download",
  description: "Download the newest StageFlo.",
  robots: { index: false, follow: false },
};

/** Where the links in our emails go. It is built again with each release, so an old email still
    gives the newest version. */
export default async function Get() {
  const [mac, windows] = await Promise.all([readLatestMacReleaseManifest(), readLatestReleaseManifest("latest.yml")]);
  const macVersion = mac?.version ?? CURRENT_VERSION;
  return (
    <div className="site-shell feedback-page">
      <TopNav brandLabel="StageFlo" />
      <main className="feedback-main">
        <GetCard
          files={{
            mac: toMacDmgUrl(mac?.arm64Url ?? MAC_ARM64_DOWNLOAD_URL, macVersion, "arm64"),
            "mac-intel": toMacDmgUrl(mac?.x64Url ?? MAC_X64_DOWNLOAD_URL, macVersion, "x64"),
            windows: toWindowsSetupUrl(windows?.url ?? WINDOWS_DOWNLOAD_URL, windows?.version ?? CURRENT_VERSION),
          }}
        />
      </main>
    </div>
  );
}
