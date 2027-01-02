import type { Metadata } from "next";
import Link from "next/link";
import MacOpenHelp from "../../components/macOpenHelp";
import TopNav from "../../components/topNav";
import WatchLink from "../../components/watchLink";
import guideStyles from "../guides.module.css";
import styles from "../help/help.module.css";
import TopicCard from "../help/topicCard";
import TopicList from "../help/topicList";

const title = "Fix a Problem | StageFlo Guides";
const description = "Quick answers when StageFlo won't install, a screen is wrong, a phone won't connect or something is missing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/fix-a-problem/" },
  openGraph: { title, description, url: "/guides/fix-a-problem/", type: "article" },
};

export default function FixAProblemPage() {
  return (
    <div className="site-shell">
      <TopNav brandLabel="StageFlo Guides" />
      <main className={guideStyles.main}>
        <nav className={guideStyles.crumbs} aria-label="Breadcrumb">
          <Link href="/guides/">Guides</Link> · Fix a problem
        </nav>
        <header className={guideStyles.header}>
          <h1 className={guideStyles.title}>Fix a problem</h1>
        </header>
        <TopicList label="What’s going wrong?">
          <section data-group className={styles.group}>
            <h2>Installing and updating</h2>
            <TopicCard id="installation-troubleshooting" title="My Mac says StageFlo can’t be opened">
            <p><WatchLink computer="mac" /></p>
            <ol>
              <li>Download StageFlo and move it to <code>Applications</code>.</li>
              <li>Try opening it once from Applications (this may show a warning).</li>
              <li>Open <strong>System Settings → Privacy &amp; Security</strong>.</li>
              <li>Scroll to Security and click <strong>Open Anyway</strong> for StageFlo.</li>
              <li>Confirm with your Mac password or Touch ID, and click <strong>Open Anyway</strong> again if it asks.</li>
            </ol>
            <MacOpenHelp />
            <p>
              On macOS 14 or older you can also Control-click StageFlo in Applications, choose <strong>Open</strong>,
              then click <strong>Open</strong> again.
            </p>
            </TopicCard>
            <TopicCard id="install-windows" title="Windows says it protected my PC">
            <p><WatchLink computer="windows" /></p>
            <ol>
              <li>Run the StageFlo installer.</li>
              <li>When SmartScreen appears, click <strong>More info</strong>.</li>
              <li>Click <strong>Run anyway</strong>.</li>
              <li>If asked by User Account Control, click <strong>Yes</strong>.</li>
              <li>Complete setup, then launch StageFlo from Start Menu.</li>
            </ol>
            <p>
              If your organization blocks unsigned apps, ask your IT admin to allow StageFlo.
            </p>
            </TopicCard>
            <TopicCard id="updates" title="How do I update StageFlo?">
            <p>
              StageFlo checks for new versions on its own and shows what it finds in the status bar at the
              bottom of the window. Click the status bar&apos;s update button, or use <strong>Check for
              Updates…</strong> in the menu, to check straight away.
            </p>
            <ul>
              <li><strong>Windows</strong> — updates download in the background without interrupting you. When one is ready, the status bar shows <strong>Restart to update</strong>: click it to restart into the new version, or carry on and it installs the next time you quit. If your outputs are open, StageFlo asks first, so a stray click can&apos;t stop a service.</li>
              <li><strong>Mac</strong> — the status bar shows <strong>Download</strong> with the new version. Click it to download the installer, then drag StageFlo into Applications to replace the old one, as when you first installed it.</li>
              <li><strong>What&apos;s new</strong> — after an update, StageFlo shows what changed. You can read it again from Help → What&apos;s New.</li>
            </ul>
            </TopicCard>
          </section>
          <section data-group className={styles.group}>
            <h2>Getting ready for the service</h2>
            <TopicCard id="microphone" title="StageFlo can’t hear the sermon">
            <ol>
              <li>Check that the microphone or sound desk is plugged in and turned on.</li>
              <li>Open <strong>Settings → AI &amp; Listening</strong> and look at the chosen microphone. If it says <strong>not connected</strong>, plug it back in or choose another one.</li>
              <li>Choose the sound desk by its name. <strong>System default</strong> uses whatever the computer has chosen, which may be a webcam or a phone.</li>
              <li>If it still won&apos;t start, close other programs that use the microphone, and check that your computer&apos;s privacy settings let StageFlo use it.</li>
            </ol>
            </TopicCard>
            <TopicCard title="StageFlo stops listening in English">
              <p>Update to 2.2.1 or later: older versions could turn English off as soon as listening started. If the computer can&apos;t keep up with two languages, English rests for a few minutes and is then tried again. Keep a laptop plugged in, and close programs you don&apos;t need.</p>
            </TopicCard>
            <TopicCard title="The remote page doesn’t load on a phone">
              <p>Check that the phone is on the same Wi-Fi as the computer, or turn on <strong>Internet</strong> in <strong>Settings → Phones</strong> and scan that code. On Windows, <strong>Phone won&apos;t connect?</strong> on the same page opens the firewall list: tick StageFlo for Private and Public.</p>
            </TopicCard>
            <TopicCard title="The words are on the wrong screen">
              <p>Choose the right screen in Settings → Screens, press Apply, and reopen the output windows.</p>
            </TopicCard>
            <TopicCard title="The internet link for phones won’t start">
              <p>Check that the computer is online, then click <strong>Try again</strong> in <strong>Settings → Phones</strong>. Some church or school networks block Cloudflare, which carries the link; ask whoever runs the network to allow it.</p>
            </TopicCard>
            <TopicCard title="The shared library won’t open">
              <p>Reconnect the cloud/network drive, wait for sync to finish, or go back to the library on this computer in Settings → Advanced.</p>
            </TopicCard>
            <TopicCard title="It says another PC is using the library">
              <p>Close StageFlo on the other machine before opening the shared library here.</p>
            </TopicCard>
            <TopicCard title="A picture or video is missing">
              <p>In <strong>Settings → Advanced → Media clean-up</strong>, click <strong>Gather</strong> to copy pictures and videos into the library, or import the file again.</p>
            </TopicCard>
            <TopicCard title="A web link slide is blank">
              <p>The website may block embedding. Use a different embeddable page or add the content as media.</p>
            </TopicCard>
            <TopicCard title="The words on the stage screen are too small">
              <p>Adjust font size in Display Settings and increase the base size.</p>
            </TopicCard>
            <TopicCard title="A Bible doesn’t show after importing it">
              <p>Go to Settings → Songs &amp; Bible, verify the translation shows in Installed, and restart the app if needed.</p>
            </TopicCard>
            <TopicCard title="Send us a log with your report">
              <p>Open Settings → Advanced → Logs, set the level to <strong>Error</strong> or <strong>All levels</strong>, and use <strong>Export File</strong> or <strong>Copy Visible</strong> to send the log with your feedback. <strong>Open Folder</strong> shows where the log files are kept.</p>
            </TopicCard>
          </section>
        </TopicList>
        <div className={styles.linkRow}>
          <Link className="button button-primary" href="/feedback/">
            Ask for help
          </Link>
          <a className="button button-secondary" href="https://github.com/zacstudios/Stageflo.app/issues" target="_blank" rel="noopener noreferrer">
            Known issues
          </a>
        </div>
      </main>
    </div>
  );
}
