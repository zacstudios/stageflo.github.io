import type { Metadata } from "next";
import TopNav from "../components/topNav";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What the StageFlo app and website collect, what stays on your computer, and your choices.",
  alternates: {
    canonical: "/privacy/",
  },
  openGraph: {
    title: "Privacy Policy | StageFlo",
    description: "What the StageFlo app and website collect, what stays on your computer, and your choices.",
    url: "/privacy/",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "StageFlo Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | StageFlo",
    description: "What the StageFlo app and website collect, what stays on your computer, and your choices.",
    images: ["/og-image.png"],
  },
};

export default function PrivacyPage() {
  return (
    <div className="site-shell">
      <TopNav brandLabel="StageFlo" />
      <main className="page-main policy">
        <header>
          <h1>Privacy Policy</h1>
          <p>Effective date: December 29, 2026. StageFlo is made by Zac Studios LTD.</p>
        </header>
        <h2>The StageFlo app</h2>
        <section className="card">
          <h3>Your content stays on your computer</h3>
          <p>
            Your songs, plans, slides, Bibles and media are kept on your computer, or in the library folder you choose. StageFlo does not upload them to us. You don’t need an account, and we don’t sell personal information.
          </p>
        </section>
        <section className="card">
          <h3>What the app sends us</h3>
          <p>
            StageFlo reports to us when it opens, every few minutes while it is running, and when you start or stop presenting. Each report holds:
          </p>
          <ul>
            <li>a random ID for that installation, with no name or email address</li>
            <li>the StageFlo version, the type of computer, and how many times StageFlo has been opened</li>
            <li>whether something is showing on the screens, but never what it is</li>
            <li>whether your phone link over the internet is on, its web address, and any connection error</li>
          </ul>
          <p>
            If something in StageFlo crashes or fails, it sends an error report with the same ID and the technical details of the error, which can include file names. We use these reports to see which versions are in use, count how many computers use StageFlo each day, and fix problems. You can turn each of them off in Settings → Advanced → What StageFlo reports.
          </p>
        </section>
        <section className="card">
          <h3>Voice to verse</h3>
          <p>
            Voice to verse uses a microphone only when you start it, or when StageFlo opens if you have chosen that. The sound is turned into words on your computer and is never sent anywhere. The first time you use a language, its speech file is downloaded from Hugging Face.
          </p>
        </section>
        <section className="card">
          <h3>Cloud AI during the sermon</h3>
          <p>
            This is optional. It works only after you add your own key from Anthropic (Claude), OpenAI or Google (Gemini), and you turn on its switch, which then stays on until you turn it off. While it is on, the words of the sermon, never the sound, go straight from your computer to the company you chose, under that company’s own privacy terms. StageFlo tries to send only the sermon and leaves out the singing and most prayer, but a prayer during the sermon or a long announcement can still be sent. Sermons can include people’s personal stories, so think about that before turning it on.
          </p>
          <p>
            “See what is sent” in StageFlo shows the exact words. That list is gone when StageFlo closes. Your key is stored encrypted on your computer and is not included in backups.
          </p>
        </section>
        <section className="card">
          <h3>Service summaries and heard verses</h3>
          <p>
            The songs and Bible verses of each service are kept on your computer for 3 months, 1 year or forever, as you choose, and you can delete each one. If you ask StageFlo to add the main points, the words of the sermon go to the AI company you chose, as above.
          </p>
          <p>
            The words of the sermon are saved on your computer only so that a crash does not lose them, and are deleted during the following night, or the next time StageFlo opens after that. The list of heard verses, with a few of the words around each one, is kept for up to 12 hours.
          </p>
        </section>
        <section className="card">
          <h3>AI assistant</h3>
          <p>
            If you connect the Claude desktop app, Claude can look up your songs, verses and plans and make the changes you ask for. What it looks up is handled by Anthropic under its own privacy terms. It is off until you connect it.
          </p>
        </section>
        <section className="card">
          <h3>Phones and online searches</h3>
          <p>
            Phones on your own network connect directly to your computer. The phone link over the internet passes through Cloudflare and has its own stageflo.app address. Over the internet, every page asks for its PIN. You can turn the link off in Settings → Phones.
          </p>
          <p>
            When you search for lyrics online, your search words go to the lyrics websites. StageFlo also contacts GitHub and our website to check for updates.
          </p>
        </section>
        <h2>This website and our emails</h2>
        <section className="card">
          <h3>What you give us</h3>
          <p>
            When you request a download, we collect your name and email address, and your church’s name if you give it. When you send feedback, we collect what you write in the form. With both, we also keep basic browser details and the time you sent it.
          </p>
        </section>
        <section className="card">
          <h3>How we use it</h3>
          <p>
            We use it to deliver your download, tell you about important product updates, and answer your feedback.
          </p>
          <p>
            If you opt in, we may also send occasional feature announcements. You can unsubscribe at any time with the link at the end of our emails.
          </p>
        </section>
        <section className="card">
          <h3>Companies that help us</h3>
          <p>
            Supabase stores our records, Resend and Brevo send our emails, Cloudflare carries the phone link, and Stripe takes payments on the Supporters page. The videos in our guides come from YouTube, which is contacted only when you press play, under Google’s own privacy terms.
          </p>
        </section>
        <section className="card">
          <h3>How long we keep it</h3>
          <p>
            We keep these records only as long as needed for support and product communication. Your StageFlo content stays on your computer until you change or delete it.
          </p>
        </section>
        <section className="card">
          <h3>Your choices</h3>
          <p>
            You can ask us for a copy of your data, or to correct or delete it, at any time by contacting <a href="mailto:zac@stageflo.app">zac@stageflo.app</a>.
          </p>
        </section>
        <section className="card">
          <h3>Children</h3>
          <p>
            StageFlo is made for churches and ministries, and is not directed to children under 13.
          </p>
        </section>
        <section className="card">
          <h3>Changes to this policy</h3>
          <p>
            When something important changes, we update this page and its date.
          </p>
        </section>
      </main>
    </div>
  );
}
