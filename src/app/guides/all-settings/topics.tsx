import type { ReactNode } from "react";
import Link from "next/link";
import Figure from "../help/figure";
import styles from "../help/help.module.css";

export type Topic = { id: string; title: string; body: ReactNode };

/** Every setting and feature in detail, grouped. The ids are linked from elsewhere, so keep them. */
export const topicGroups: { title: string; topics: Topic[] }[] = [
  {
    title: "Start here",
    topics: [
      {
        id: "first-service",
        title: "Run your first service",
        body: (
          <>
            <ol>
              <li>Install StageFlo from the downloads page and launch the app.</li>
              <li>In Settings → Songs &amp; Bible, import a song pack or add songs manually.</li>
              <li>In Settings → Songs &amp; Bible, download or import a translation.</li>
              <li>Open Settings → Screens, choose what each screen shows, such as <strong>Audience</strong> and <strong>Stage</strong>, and press <strong>Apply</strong>. See <a href="#set-up-screens">How to: Set Up Your Screens</a>.</li>
              <li>Make a plan from the <strong>Sunday Service</strong> template and add 2–3 songs and one scripture passage to its sections.</li>
              <li>Choose a library folder in Settings → Advanced if you want the same library available on another PC.</li>
              <li>Open Settings → Phones and scan <strong>Scan to join</strong> on a phone; pick the stage link for the singer view.</li>
              <li>Practice Next/Previous with the hotkeys or the phone remote before going live.</li>
            </ol>
          </>
        ),
      },
      {
        id: "core-workflow",
        title: "How StageFlo works",
        body: (
          <>
            <p>Most teams use this sequence every week:</p>
            <ol>
              <li>Set up your screens once in <strong>Settings → Screens</strong>. See <a href="#set-up-screens">How to: Set Up Your Screens</a>.</li>
              <li>Start the week&apos;s plan from your order-of-service template and fill each section with songs, scriptures, media, and custom slides. See <a href="#plan-workflow">How to: Plan a Service</a>.</li>
              <li>Prepare the scripture: pick your version set, paste the sermon&apos;s references, and bookmark or word-study the key verses.</li>
              <li>Style text and backgrounds in the editor, or give an output its own look.</li>
              <li>Preview transitions and timing in operator view.</li>
              <li>Go live to the audience and stage screens, and move through the plan section by section.</li>
              <li>Control slides with hotkeys or the phone remote, send cues with the stage message, and keep time with timers.</li>
            </ol>
            <Figure
              src="/screenshots/docs/workspace.png"
              alt="StageFlo workspace with the song library, slide grid, Sunday plan, and audience preview."
              caption="The workspace: library on the left, slides in the middle, the service plan below in its sections, and the audience preview on the right."
              width={2880}
              height={1760}
            />
          </>
        ),
      },
      {
        id: "service-safety-tools",
        title: "Tools that keep a service safe",
        body: (
          <>
            <ul>
              <li><strong>Output Lock</strong> — lock output windows to avoid accidental screen changes during service.</li>
              <li><strong>Standby</strong> — Black or Clear keeps the audience screen open; the Go Live button shows a blue Standby outline. Click it to go live again, or with nothing selected, to turn the screens off.</li>
              <li><strong>Go Live with nothing selected</strong> — opens the audience, stage and center stage screens on standby, ready for the first item. The <strong>Stage</strong> button turns just the stage screen on or off.</li>
              <li><strong>Preview first</strong> — clicking a song or passage opens it in the preview; nothing reaches the audience until you go live.</li>
              <li><strong>Undo</strong> — a plan item, a heard verse or a stage layout you remove can be brought back with <strong>Undo</strong>.</li>
              <li><strong>What is on the screens</strong> — while you preview something else, a green line above the preview, such as <strong>On the screens: Amazing grace</strong>, says what everyone is looking at.</li>
              <li><strong>Escape</strong> — clears the screens, but only when nothing is open in front. With a menu or box open, it closes that first.</li>
            </ul>
            <div className={styles.callout}>
              Output Lock quick keys: <strong>Cmd+L</strong> to lock, <strong>Cmd+R</strong> to restore.
            </div>
          </>
        ),
      },
    ],
  },
  {
    title: "Plans and timers",
    topics: [
      {
        id: "plan-workflow",
        title: "Plan a service, week by week",
        body: (
          <>
            <div className={styles.callout}>
              Step by step, with pictures:{" "}
              <Link href="/guides/sections/">Organise a plan into sections</Link>,{" "}
              <Link href="/guides/sunday-template/">Save your Sunday service as a template</Link> and{" "}
              <Link href="/guides/run-service/">Run the service from the plan</Link>.{" "}
              <Link href="/guides/">All guides →</Link>
            </div>
            <p>A weekly routine that keeps the plan, the screens and the team in step.</p>
            <h3>Once: make your order of service</h3>
            <ol>
              <li>Make a plan and add a section for each part of your service with <strong>+ Section</strong>: such as <strong>Welcome</strong>, <strong>Worship</strong>, <strong>Bible Readings</strong>, <strong>Message</strong>, <strong>Offering</strong> and <strong>Closing</strong>.</li>
              <li>Right-click each section to give it a <strong>Planned time…</strong> (such as 20 minutes), a colour, and a note for the team (<em>Pastor John leads, keys only</em>). Choose <strong>Count down the planned time</strong> for a part that must finish on time, such as the message.</li>
              <li>Add the items that are there every week, such as the countdown video, welcome slides and announcements, into their sections.</li>
              <li>With the template button in the plan toolbar, choose <strong>Save sections and items as a template…</strong>.</li>
            </ol>
            <h3>Each week: fill the plan</h3>
            <ol>
              <li>Click <strong>+</strong> (or the quick button for the coming Sunday) and choose your template under <strong>Start with</strong>. The new plan opens with its sections and weekly items in place.</li>
              <li>Click a section, then add songs, verses, media and slides: they go to the end of that section. You can also drag them from the library onto a section heading, or straight under an item.</li>
              <li>Set each song&apos;s key and BPM, or let the music director do it from their phone ahead of time.</li>
              <li>To rearrange, drag an item by its row; Cmd-click (Ctrl-click on Windows) or Shift-click to pick several and drag them together.</li>
              <li>Print the order of service, or save it as a PDF, with the printer button for the team or the bulletin.</li>
            </ol>
            <h3>During the service</h3>
            <ol>
              <li>Double-click the first item to put it on the screens. Press <strong>→</strong> to move through the slides; on an item&apos;s last slide, → again moves on to the next item, into the next section when that&apos;s where it is.</li>
              <li>Turn on <strong>Focus</strong> (the crosshair) to keep only the current section open as the service moves on.</li>
              <li>The section&apos;s clock (<strong>WORSHIP 12:40 / 20:00</strong>) shows on the stage screen, the stage link and the phone remote, and turns red when the section runs over. Pause it or add a minute from the <strong>Timers</strong> panel.</li>
              <li>Or run it all from a phone: <strong>Next: …</strong> on the remote opens the next item, ready to go live.</li>
            </ol>
            <h3>Sharing a plan with another computer</h3>
            <p>
              <strong>Export</strong> saves the plan as a <code>.sfplan</code> file with everything it uses; <strong>Import</strong>{" "}
              it on the other computer. A song or slide that&apos;s already there under the same title is used only if
              it matches; if your copy has corrected lyrics, the plan&apos;s version is added beside the one already
              there, and the import message tells you. See <a href="#service-plans">Service Plans</a>.
            </p>
          </>
        ),
      },
      {
        id: "service-plans",
        title: "Everything a plan can do",
        body: (
          <>
            <p>
              A plan is the running order of a service. It sits in the <strong>Plan</strong> tab under the
              slides as a tree: <strong>sections</strong> are headings with a coloured edge, and their items sit
              under them. Every song, passage, picture and slide in a plan keeps its own look.
            </p>
            <h3>Build a Plan</h3>
            <ul>
              <li><strong>New plan</strong> — click <strong>+</strong> to name a plan, give it a date and start it from a template, or use the quick button for the coming Sunday.</li>
              <li><strong>Pick a plan</strong> — click the plan&apos;s name. The list shows plans from the last 7 days and any later ones; <strong>Show older plans</strong> shows the rest, and searching looks through all of them.</li>
              <li><strong>Sections</strong> — <strong>+ Section</strong> adds one, such as Worship or Message, or with your own name. Right-click a section for <strong>Planned time…</strong>, <strong>Add note…</strong>, a colour, <strong>Rename…</strong>, <strong>Duplicate section</strong>, <strong>Duplicate with its items</strong> and <strong>Remove section</strong> (its items stay). <strong>▾</strong> closes a section while you work on the rest.</li>
              <li><strong>Add to it</strong> — click a section, then use <strong>Add to Plan</strong> on a song, verse or passage, picture or video, or custom slide: it goes at the end of that section. Or drag from the library onto a section heading, or onto an item to put it just after. In the Bible tab you can add a whole chapter, a range, a pasted list of references, or a verse with its word study words.</li>
              <li><strong>Order</strong> — drag an item to move it (the section it will land in lights up with <strong>Move here</strong>), or right-click → <strong>Move to section</strong>. Cmd-click (Ctrl-click) or Shift-click picks several to move together. Drag a section to move it with everything in it. Use × to take an item out.</li>
              <li><strong>Templates</strong> — the template button saves a plan&apos;s sections (with their time, colour and note), or the sections and the items that are there every week, for new plans to start from. <strong>Sunday Service</strong> is ready to use.</li>
              <li><strong>Keyboard</strong> — press Tab to get into the plan; ↑ ↓ move between rows, ← → close and open sections, and Enter opens an item.</li>
            </ul>
            <h3>During the Service</h3>
            <ul>
              <li><strong>Open an item</strong> — click it to put it in the preview; nothing reaches the screens until you go live. Double-click to open it and go live in one step.</li>
              <li><strong>Move on</strong> — on an item&apos;s last slide, → shows <strong>End · → again for …</strong>; press → again to open the next item, across sections.</li>
              <li><strong>Where the service is</strong> — the current section shows <strong>● 2 of 3</strong>; sections already done are dimmed. The stage screen shows <strong>WORSHIP · 2 of 3 · Next: Bible Readings</strong> under its top bar. <strong>Focus</strong> (the crosshair) keeps only the current section open.</li>
              <li><strong>Section clock</strong> — a section with a planned time shows its time so far against the plan, on the stage screen, the stage link and the phone remote, turning red when over. Its controls are at the top of the <strong>Timers</strong> panel.</li>
              <li><strong>Colours</strong> — the open item is outlined purple, blue while it is in the preview but not on the screens, green while it is on the screens, and red when the screen is black.</li>
              <li><strong>Its own look</strong> — change the background, overlays, text position or key and BPM while an item is open, then click <strong>Update Plan Item</strong>. The change is kept on that item only; the song in the library stays as it was.</li>
              <li><strong>From the phone</strong> — the remote&apos;s <strong>Plan</strong> tab shows the sections; tap one to add from the phone into it, or tap an item to open it. <strong>Next: …</strong> on the Control tab opens the next item.</li>
            </ul>
            <h3>Reuse and Share</h3>
            <ul>
              <li><strong>Duplicate</strong> a plan to start next week&apos;s from this week&apos;s.</li>
              <li><strong>Print</strong> — the printer button gives <strong>Save as PDF…</strong> or <strong>Print…</strong>: one page with each section, its time and note, and the items numbered.</li>
              <li><strong>Export</strong> a plan as a <code>.sfplan</code> file with everything it uses (songs, media, overlays and the Bible look) and <strong>Import</strong> it on another computer. See <a href="#library-backups">Library &amp; Backups</a>.</li>
              <li><strong>What import keeps</strong> — a song or custom slide already there under the same title is used only if its lyrics (or what the slide shows) match; otherwise the plan&apos;s version is added beside it, so the screens show what was planned. A verse whose Bible version isn&apos;t installed uses one that is, and the import message says which.</li>
            </ul>
          </>
        ),
      },
      {
        id: "timers",
        title: "Timers",
        body: (
          <>
            <p>
              Timers keep the service on time: a countdown for the preacher, a clock for the band, or a
              countdown to the start of the service on the audience screen.
            </p>
            <ul>
              <li><strong>Stage timers</strong> — click <strong>+</strong> under <strong>Timers</strong> in the preview panel and choose <strong>Countdown</strong> (a set length, such as 30 minutes), <strong>Countdown to Time</strong> (until a time of day, such as 10:30), <strong>Elapsed Time</strong> (counts up), or <strong>Clock</strong>. They show on the stage display.</li>
              <li><strong>Run them</strong> — the main timer and what is up next are always in sight; the arrow opens the rest. Start, stop and reset each timer from its row. A plain number means minutes. Timers come back if StageFlo restarts on the same day. Open a row to rename it, set its time, and turn on <strong>Allows Overrun</strong> to keep counting past zero so you can see how far over you are.</li>
              <li><strong>On a slide</strong> — in the slide editor, add a countdown timer to a slide, such as a welcome screen that counts down to the start. Style it like text and place it anywhere; it shows on the audience screen with that slide. While that slide is open, its timer is listed under <strong>Custom Slide Timers</strong> in the preview panel, with the same controls.</li>
              <li><strong>Section timers</strong> — a plan section with a planned time has its own clock while the service is in it, at the top of the Timers panel with Pause, Restart and ±1 minute. <strong>Show on</strong> chooses Stage, Audience or both. See <a href="#plan-workflow">How to: Plan a Service</a>.</li>
              <li><strong>Hide or show</strong> — press <strong>Shift+K</strong> to hide the timer layer on the outputs and again to bring it back.</li>
              <li><strong>From the phone</strong> — tap the <strong>Timer</strong> box at the top of the phone remote to start, pause or reset any timer.</li>
            </ul>
          </>
        ),
      },
      {
        id: "stage-message",
        title: "Stage message",
        body: (
          <>
            <p>
              Send a short note to the people on stage without the congregation seeing it, such as
              <em> Band ready in 30 seconds</em> or <em>Pastor, mic 2</em>.
            </p>
            <ul>
              <li><strong>Send</strong> — click the speech bubble at the top of the preview panel, type the note (up to 400 characters), and click <strong>Send To Stage</strong>.</li>
              <li><strong>How it shows</strong> — <strong>Inline</strong> puts it in the message box on the stage display, <strong>Popup</strong> shows it as a large yellow banner that is hard to miss, and <strong>Both</strong> does both. Over the lyrics, a long message makes the top bar taller so it stays readable.</li>
              <li><strong>On standby</strong> — when the screens are cleared, the message fills the stage screen as a large yellow card, with the clock and timer above it.</li>
              <li><strong>Stage screen off?</strong> — sending a message turns the stage screen on, on standby, without turning on the audience screen.</li>
              <li><strong>Clear</strong> — the bubble turns yellow while a message is up. Click <strong>Clear</strong>, or the small × on the bubble, to take it down.</li>
              <li><strong>From a phone</strong> — the phone remote&apos;s speech bubble and the music director page can send and clear the message too.</li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    title: "Songs and Bible",
    topics: [
      {
        id: "songs-key-bpm",
        title: "Song key and BPM",
        body: (
          <>
            <p>
              Open the Songs tab in the library to search by title, lyrics, or song number. Click a song to
              preview it, then use <strong>Add to Plan</strong> or go live.
            </p>
            <ul>
              <li><strong>Song numbers</strong> — type a CCLI or VerseVIEW number to put that song first. This works the same on the phone remote.</li>
              <li><strong>Key and BPM</strong> — the <strong>Key · BPM</strong> button in the song header opens the key picker, BPM, and <strong>Tap</strong>. Changing the key transposes the chords on stage and on the music director page.</li>
              <li><strong>Tap</strong> — tap on the beat to line up every beat pulse with the band. Three taps in time set the BPM; double presses are ignored and a pause of more than 2 seconds starts a new count.</li>
              <li><strong>Per-service changes</strong> — a key or BPM chosen while a plan item is open is saved on that plan item, not on the library song.</li>
            </ul>
            <Figure
              src="/screenshots/docs/songs.png"
              alt="Song library with the Key and BPM panel open above the slides."
              caption="The Key · BPM panel: key, BPM, and Tap for the open song."
              width={2880}
              height={1760}
            />
          </>
        ),
      },
      {
        id: "song-editing",
        title: "Song editing",
        body: (
          <>
            <p>
              The song editor is built for fast copy-paste entry when you already have a full song text.
            </p>
            <ul>
              <li><strong>Smart Split</strong> — Paste a full song into Primary Lyrics or Transliteration and StageFlo can split it into verse/chorus sections.</li>
              <li><strong>Number Cleanup</strong> — Leading verse numbers such as “1”, “2”, “3” are removed from pasted verse text.</li>
              <li><strong>Transliteration Matching</strong> — Pasting transliteration can fill existing verse boxes instead of creating duplicate sections.</li>
              <li><strong>Undo</strong> — Cmd+Z on macOS and Ctrl+Z on Windows restore recent song-editor text changes.</li>
              <li><strong>Slide Number Loading</strong> — Press slide numbers as hotkeys. Use 1-9 for single digits and type multi-digit numbers for slides 10 and above.</li>
            </ul>
            <div className={styles.callout}>
              In Manual line mode, leave a blank line between two lyric lines to force a slide break
              there — useful for giving one impactful line its own slide without changing the
              lines-per-slide setting for the rest of the song.
            </div>
          </>
        ),
      },
      {
        id: "chords",
        title: "Chords",
        body: (
          <>
            <p>
              StageFlo supports ChordPro-style chord markers inside song lyrics or transliteration, while
              keeping congregation slides clean.
            </p>
            <div className={styles.quickGrid}>
              <article className={styles.quickCard}>
                <h3>How to Enter</h3>
                <p>
                  Add chords inline with square brackets, for example <code>[G]Lord I [D]lift</code>.
                  StageFlo reads the markers as chord data and strips them from normal audience lyrics.
                </p>
              </article>
              <article className={styles.quickCard}>
                <h3>Where Chords Show</h3>
                <p>
                  Chords can show on Stage Display and Remote confidence views when Settings → Looks →
                  Stage Display → Show Chords is enabled. Projector and lower-third outputs show clean lyrics.
                </p>
              </article>
            </div>
            <div className={styles.callout}>
              Chord imports from third-party databases are not bundled. Add or edit chords directly in the
              song text so your own library stays clear and predictable.
            </div>
          </>
        ),
      },
      {
        id: "settings-songs",
        title: "Song settings",
        body: (
          <>
            <p>Import, export, and manage your song database. Found in Settings → Songs &amp; Bible.</p>
            <ul>
              <li><strong>Song Pack</strong> — Import a pre-built song pack (OpenLyrics XML format) to populate your library instantly. Language packs for Malayalam, Tamil, Hindi, and others are available.</li>
              <li><strong>Import Songs</strong> — Import individual songs or bulk XML files from your file system.</li>
              <li><strong>Export Songs</strong> — Export your entire library as an XML file for backup or sharing with another StageFlo installation.</li>
              <li><strong>Online Lyrics Search</strong> — Search online from the song library and import lyrics when a suitable source is found.</li>
              <li><strong>Library Updates</strong> — StageFlo checks installed song packs and Bible editions every six hours (not while live) and updates songs you have not edited. Use <strong>Check now</strong> to run it straight away.</li>
              <li><strong>Song Usage</strong> — see which songs went live in a period, with their CCLI / VerseVIEW numbers, and export a CSV for licence reporting.</li>
              <li><strong>Delete All Songs</strong> — Clears the entire database. Use before re-importing a clean pack.</li>
            </ul>
            <div className={styles.callout}>
              Imported online lyrics can preserve section labels such as Verse, Chorus, Bridge, and
              parenthesized labels like (Chorus) when the source text includes them.
            </div>
            <Figure
              src="/screenshots/docs/settings-songs.png"
              alt="Settings, Songs &amp; Bible: library updates, duplicate handling, and OpenLyrics import and export."
              caption="Settings → Songs &amp; Bible."
              width={1920}
              height={1400}
            />
          </>
        ),
      },
      {
        id: "bible-browser",
        title: "Bible",
        body: (
          <>
            <p>
              Open the Bible tab to browse books and chapters or search. Type a reference such as{" "}
              <code>John 3:16-18</code> or <code>Mark 14 8</code> and press Enter to put it live; a chapter on
              its own or a word search opens in the preview instead.
            </p>
            <h3>Search</h3>
            <ul>
              <li><strong>Any language</strong> — search Malayalam, Hindi and Telugu words, and type references with a local or romanised book name, such as <code>യോഹന്നാൻ 3:16</code>, <code>यूहन्ना 3:16</code> or <code>yohannan 3:16</code>.</li>
              <li><strong>Exact phrases</strong> — put words in quotes, such as <code>&quot;so loved the world&quot;</code>.</li>
              <li><strong>Did you mean</strong> — a search that finds nothing suggests the right spelling.</li>
              <li><strong>Other versions</strong> — when your main version has no match, StageFlo looks in your other versions and every installed Bible, and shows the verse in your main version.</li>
              <li>Matched words are highlighted, results show the verses around them, and recent searches appear when you click into the empty search box.</li>
            </ul>
            <h3>Reading and the verse index</h3>
            <ul>
              <li><strong>Parallel versions</strong> — up to two versions go on the screens with your main one. In <strong>Filters</strong>, turn on more installed Bibles to read in the list; those never appear on the outputs. When the panel is wide, versions sit side by side in columns.</li>
              <li><strong>Version sets</strong> — save the versions you use together from the <strong>Sets</strong> button above the search box, and switch between them in one click.</li>
              <li><strong>Verse numbers</strong> — in the grid, click a number to put the verse in the preview; its words show above the numbers, in every version you picked. Right-click a verse for its cross references and Word study.</li>
              <li><strong>Next chapter</strong> — use the arrows beside the chapter name, or press → again at the end of a chapter to carry on into the next one. A plan passage carries on with its next verse first.</li>
              <li><strong>Grid or list</strong> — one switch moves books, chapters and verses between a grid and a list. Recently used books and chapters are marked.</li>
              <li><strong>Book names</strong> — in <strong>Filters</strong>, turn on <strong>Book names in Malayalam</strong> (or Hindi or Telugu) to show book names, and the reference on screen, in your main version&apos;s language.</li>
            </ul>
            <h3>Preparing a service</h3>
            <ul>
              <li><strong>Right-click a verse</strong> — <strong>Find</strong> the word you clicked in every version, open <strong>Word study</strong>, <strong>Copy</strong> the verse with or without its other versions, <strong>Bookmark</strong> it, or add it to the plan. This works in the chapter, the search results, Recent, and on Bible slides in the slide preview.</li>
              <li><strong>Ranges</strong> — Shift-click a second verse to pick a range. The Start/End picker opens from the button beside <strong>Verses</strong>.</li>
              <li><strong>Paste references</strong> — paste a sermon&apos;s list, such as <code>John 3:16; Rom 8:28-30; Ps 23</code>, and add every passage to the plan in order.</li>
              <li><strong>Bookmarks</strong> — star verses while you prepare and find them in the Bookmarks list. <strong>Clear</strong> removes them after the service.</li>
              <li><strong>Recent</strong> — verses you used, with a <strong>Clear</strong> button and <strong>Undo</strong> in case it was pressed by mistake.</li>
              <li><strong>Verse ranges in plans</strong> — a passage added to the plan remembers its translation and layout.</li>
            </ul>
            <Figure
              src="/screenshots/docs/bible.png"
              alt="John 3 in the Bible panel with NKJV and MALTR side by side, and the chapter in the slide preview in three versions."
              caption="A wide Bible panel shows your versions in columns. The slide preview holds the chapter."
              width={2880}
              height={1760}
            />
          </>
        ),
      },
      {
        id: "word-study",
        title: "Word study",
        body: (
          <>
            <p>
              Word study shows the Greek or Hebrew word behind each word of the King James Version, using
              Strong&apos;s numbers. Turn it on in Settings → Songs &amp; Bible or from the Word study window; it adds
              about 40&nbsp;MB to the library and works offline.
            </p>
            <ul>
              <li><strong>Open it</strong> — right-click a verse (in the chapter, search results, Recent, or a Bible slide in the slide preview) and choose <strong>Word study</strong>. It opens on the word you clicked, or on the verse&apos;s rarest word.</li>
              <li><strong>What it shows</strong> — the original word such as <strong>ἀγαπάω · agapáō</strong>, its meaning, how else the KJV translates it, and every verse that uses it, listed in your main version.</li>
              <li><strong>Any version</strong> — your version&apos;s verse is shown above the KJV&apos;s words. Where your version numbers a chapter&apos;s verses differently from the KJV (such as Exodus 7 in the BSI), the window says so and ‹ › pick the KJV verse whose words match.</li>
              <li><strong>Show</strong> — puts the word and its meaning on the screens in your Bible look, right after its verse in the chapter, so ← goes back to the verse and → carries on. <strong>Preview</strong> puts it in the preview first. It also appears in the lower third and on the phone.</li>
              <li><strong>Back to the verse</strong> — the button at the top, Escape, or a click outside the window takes the words out and puts back what the preview held, whether that was the chapter, a song or a plan item.</li>
              <li><strong>On the slides</strong> — words you&apos;ve shown are listed at the top of the window; press × on one to take just that word out.</li>
              <li><strong>Stage</strong> — sends the word to the stage screen only, for the preacher. It stays while the slides move on, until you press <strong>On stage</strong> again or its chip beside the stage message button in the preview.</li>
              <li><strong>Add to plan</strong> — adds the verse to the plan with its words after it, shown as <strong>John 3:16 · ἀγαπάω</strong>, so words can be prepared before the service.</li>
              <li><strong>From the phone</strong> — open a verse in the phone&apos;s Bible tab (Books) and tap <strong>Word study</strong> beside Show, or tap <strong>⋯</strong> on a search result or Recent verse. Tap a word, then <strong>Show</strong>, <strong>Stage</strong> or <strong>Back to verse</strong>.</li>
            </ul>
            <Figure
              src="/screenshots/docs/word-study.png"
              alt="Word study for John 3:16 with loved selected: ἀγαπάω, agapáō, to love, with Preview, Show, Stage and Add to plan."
              caption="Word study on John 3:16: the NKJV verse above the KJV&apos;s words, and ἀγαπάω with its meaning and the verses that use it."
              width={2230}
              height={1760}
            />
            <Figure
              src="/screenshots/docs/stage-word-study.png"
              alt="Stage display showing John 3:14 with a word study card for ἀγαπάω at the bottom."
              caption="Stage sends the word to the stage display only, for the preacher."
              width={1280}
              height={720}
            />
            <div className={styles.callout}>
              Sources: the KJV with Strong&apos;s numbers (public domain), Strong&apos;s Greek dictionary (CC0)
              and the Open Scriptures Hebrew lexicon (CC BY 4.0). A library backup remembers that word study
              is on, and restoring it turns it on again.
            </div>
          </>
        ),
      },
      {
        id: "settings-bible",
        title: "Bible settings",
        body: (
          <>
            <p>
              Manage Bible translations used in presentations. Found in Settings → Songs &amp; Bible.
            </p>
            <ul>
              <li><strong>Download a Translation</strong> — Browse available translations, select a version, and download it directly into StageFlo. No external files needed.</li>
              <li><strong>From a file</strong> — Add a Bible in USFM, USFX, OSIS or Zefania format, also as a zip file. Useful for languages that are not in the list. See <Link href="/guides/add-bible/">Add a Bible</Link>.</li>
              <li><strong>Installed Translations</strong> — View and delete installed translations to manage storage.</li>
              <li><strong>Verse Ranges</strong> — Add a full chapter, one verse such as John 1:1, or a range such as John 1:1-6.</li>
              <li><strong>Word Study</strong> — Turn word study on or off. It loads the KJV with Strong&apos;s numbers and the Greek and Hebrew dictionaries, about 40&nbsp;MB. See <a href="#word-study">Word Study</a>.</li>
            </ul>
            <div className={styles.callout}>
              For multilingual services, install multiple translations. You can switch the active Bible
              while building slides without leaving the app.
            </div>
          </>
        ),
      },
      {
        id: "listening",
        title: "Listening, cloud AI and the service summary",
        body: (
          <>
            <div className={styles.callout}>
              Step by step, with pictures:{" "}
              <Link href="/guides/voice-to-verse/">Let StageFlo find the verses</Link>.
            </div>
            <p>
              Languages, the microphone and cloud AI are set up once in{" "}
              <strong>Settings → AI &amp; Listening</strong>. During the service everything is under{" "}
              <strong>Heard verses</strong> in the preview panel.
            </p>
            <ul>
              <li><strong>Languages</strong> — Malayalam, Hindi, Telugu, Tamil, Kannada, Marathi or English: one at a time, with English beside it if you like. Each is downloaded once.</li>
              <li><strong>Microphone</strong> — turns listening on and off, and fills up when there is sound. <strong>Start listening when StageFlo opens</strong> does it for you.</li>
              <li><strong>Live words</strong> — the small arrow shows what StageFlo is hearing.</li>
              <li><strong>Next</strong> — after two verses heard in a row, the one after them is ready to send. It lights up when the preacher starts it.</li>
              <li><strong>Maybe</strong> — a guess from a Bible story or a verse said in the preacher&apos;s own words. Read it before you send it.</li>
              <li><strong>Remove</strong> and <strong>Clear</strong> — take verses off the list; <strong>Undo</strong> brings them back. The list also comes back after a restart, for up to 12 hours.</li>
            </ul>
            <h3>Cloud AI During the Sermon</h3>
            <p>
              Optional. With your own key from Claude, OpenAI or Gemini (
              <Link href="/guides/ai-key/">how to get one</Link>), StageFlo finds more verses that are said in
              the preacher&apos;s own words. The switch stays as you leave it, also after a restart, and the cloud
              button beside the heard verses is the same switch. While it is on, the words of the sermon, never the
              sound, go to that company, which charges your account. StageFlo notices the preaching by itself and
              leaves out the singing and most prayer. A prayer in the middle of the sermon, or a long announcement,
              can still be sent, so turn it off if something is private. <strong>See what is sent</strong> shows the
              exact words.
            </p>
            <h3>Service Summary</h3>
            <p>
              After the service, click <strong>Service summary</strong> above the heard verses. The page lists the
              songs and Bible verses that were on the screens; verses that were only heard can be added. Correct it,
              then copy it or save it as a PDF. With a cloud AI key, <strong>Add main points</strong> sends the words
              of the sermon to the company you chose and writes the main points. Summaries are kept for 3 months, 1
              year or forever: choose in Settings. The words of the sermon are deleted by the next morning.
            </p>
          </>
        ),
      },
      {
        id: "claude",
        title: "Claude",
        body: (
          <>
            <p>
              Connect the Claude desktop app in <strong>Settings → AI &amp; Listening</strong>: Claude opens by itself
              and asks to install StageFlo (<Link href="/guides/connect-claude/">step by step</Link>). Then ask it in
              your own words to find songs and verses or build a plan. It is off until you connect it, and needs no
              cloud AI key.
            </p>
            <ul>
              <li><strong>Plans</strong> — Claude can make and change them. StageFlo shows what changed, with <strong>Undo</strong>.</li>
              <li><strong>Screens</strong> — StageFlo asks you each time before Claude changes what is showing. <strong>Let AI control the screens</strong> stops the asking until StageFlo closes.</li>
              <li><strong>Privacy</strong> — what Claude looks up in your library is sent to Anthropic. The file <strong>StageFlo for Claude</strong> holds the key to your StageFlo, so don&apos;t share it.</li>
            </ul>
          </>
        ),
      },
      {
        id: "ai-semantic-search",
        title: "AI search",
        body: (
          <>
            <p>
              StageFlo can search by meaning, not only exact words. This helps teams find songs and
              scripture quickly even when they remember ideas, stories, or themes instead of exact text.
            </p>
            <ul>
              <li><strong>Meaning-first search</strong> — queries like “women at the well” can find John 4 without exact phrase matching.</li>
              <li><strong>Multilingual support</strong> — works across English, Malayalam, Hindi, Tamil, Telugu, and more.</li>
              <li><strong>Fully offline</strong> — semantic model runs locally in-app; no cloud dependency during service.</li>
              <li><strong>Bible + songs</strong> — results can include both scripture and song matches in one workflow.</li>
              <li><strong>Malayalam verses</strong> — turn on <strong>Search Malayalam verses by meaning</strong> to search a Malayalam Bible this way too. It downloads about 135&nbsp;MB once.</li>
              <li><strong>Keyword fallback</strong> — Bible and song search indexes are rebuilt in the background so title, lyric, and scripture searches stay fast.</li>
            </ul>
            <div className={styles.callout}>
              Turn AI search on in Settings → AI &amp; Listening. If keyword search returns nothing, open the AI tab in
              the Song Library and search by topic, mood, story, or theme.
            </div>
          </>
        ),
      },
    ],
  },
  {
    title: "Slides and backgrounds",
    topics: [
      {
        id: "slide-editor",
        title: "Custom slides and the slide editor",
        body: (
          <>
            <p>
              The <strong>Slides</strong> tab in the library holds your own slides and imported
              presentations: announcements, sermon points, welcome screens. The slide editor designs those
              and also fine-tunes any song or Bible slide.
            </p>
            <h3>Custom Slides</h3>
            <ul>
              <li><strong>New custom slide</strong> — start a blank slide and design it in the editor.</li>
              <li><strong>Import a presentation</strong> — bring in PowerPoint <em>as editable text layers</em> to change the words in StageFlo, or PowerPoint or PDF <em>with visual fidelity</em> to keep each slide exactly as designed.</li>
              <li><strong>Follow the file</strong> — click the link button on an imported deck, <strong>Choose the file…</strong>, and changes to the PowerPoint or PDF come in by themselves, also from someone else through OneDrive, and in your plans. A new version waits while the slides are on the screens. If you changed the slides in StageFlo, it asks before replacing them.</li>
              <li><strong>Import a new version</strong> — import a file with the same name and StageFlo asks what to do. <strong>Replace</strong> puts the new slides in place of the old ones, also in your service plans; changes you made to those slides in StageFlo are lost. <strong>Import as New</strong> keeps both.</li>
              <li><strong>Hidden slides</strong> — slides hidden in PowerPoint are left out.</li>
              <li><strong>Decks</strong> — load a whole imported deck into the preview, or add the whole deck or a single slide to the plan.</li>
            </ul>
            <h3>The Editor</h3>
            <p>
              Open it from <strong>Slide Editor</strong> above the slide preview, or <strong>Open in individual
              slide editor</strong> on a custom slide.
            </p>
            <ul>
              <li><strong>Add</strong> — text layers, shapes, pictures and videos (from the library or a file), an embedded web page, or a countdown timer.</li>
              <li><strong>Arrange</strong> — drag to move and resize, rotate, bring forward or send back, and use the grid to line things up. The arrow buttons and your keyboard&apos;s arrow keys nudge the selected layer.</li>
              <li><strong>Text</strong> — font, size, colour, bold and italic, for a whole layer or a selection.</li>
              <li><strong>Every slide in the set</strong> — copy a layer&apos;s position, its text style, or a slide&apos;s media to every slide of the song, passage or deck in one click.</li>
              <li><strong>Reset</strong> — put a song or Bible layer back where StageFlo first placed it.</li>
              <li><strong>Plan items</strong> — pick a plan item to keep changes on that item only, so the song in the library stays as it was.</li>
            </ul>
          </>
        ),
      },
      {
        id: "media-web-links",
        title: "Media and web links",
        body: (
          <>
            <p>
              Media, backgrounds, overlays, and web slides are managed through the library so services can
              move cleanly between machines.
            </p>
            <ul>
              <li><strong>Managed Media</strong> — Media added to custom slides, backgrounds, and overlays is copied into the active library folder.</li>
              <li><strong>Portable Plans</strong> — Portable plan exports include referenced media and custom presentations needed by that plan.</li>
              <li><strong>Full Backups</strong> — Full library backups include managed media, backgrounds, overlays, plans, songs, and custom slides.</li>
              <li><strong>PowerPoint Imports</strong> — Imported slides keep their text size, spacing and outline, 4:3 slides sit in the middle of the screen, and shadows, gradient backgrounds and <strong>Hide background graphics</strong> come across. Charts, SmartArt and other objects StageFlo cannot rebuild come in as pictures; this needs PowerPoint or LibreOffice on the computer.</li>
              <li><strong>Web Link Slides</strong> — Web slides can load normal embeddable webpages when the site allows framing.</li>
              <li><strong>YouTube Removed</strong> — YouTube-specific media integration was removed because embedded playback can be blocked by sign-in, bot checks, CSP restrictions, and unreliable controls.</li>
            </ul>
            <div className={styles.callout}>
              Some websites block being shown inside another app or browser frame. If a web link does not
              load, test a different page or use a captured media file instead.
            </div>
          </>
        ),
      },
      {
        id: "backgrounds",
        title: "Backgrounds",
        body: (
          <>
            <p>
              The Background tab holds your pictures and videos. Click <strong>Import</strong> to add files, then
              click a background to put it behind the current song or passage.
            </p>
            <ul>
              <li><strong>Adjust look…</strong> — right-click a background to change its brightness, saturation, and blur. The output follows as you drag, and the settings are kept in backups.</li>
              <li><strong>Clear BG</strong> — removes the background from the current item.</li>
              <li><strong>Readability</strong> — use Dim and the Shadow, Panel, or Bars text backing in the preview panel to keep lyrics readable over busy pictures. The settings stay as you move between songs, verses and backgrounds; to give one background its own, such as more dim for a bright photo, show a slide that uses it and click <strong>Save for this background</strong>.</li>
            </ul>
            <Figure
              src="/screenshots/docs/backgrounds.png"
              alt="Background tab with four backgrounds and the Adjust look panel open."
              caption="Right-click a background and choose Adjust look… for brightness, saturation, and blur."
              width={2880}
              height={1760}
            />
          </>
        ),
      },
      {
        id: "visualizer",
        title: "Visualizer",
        body: (
          <>
            <p>
              The Visualizer tab makes moving backgrounds that need no video files: Aurora, Nebula, Water,
              Kaleido, and many more, each with palettes, motion, and symmetry settings.
            </p>
            <ul>
              <li><strong>Use it</strong> — click a look to apply it, or drag it onto a slide, song, or Bible passage. <strong>Surprise</strong> picks a random look.</li>
              <li><strong>Beat</strong> — set a BPM, press <strong>Tap</strong> on the beat (or the <strong>T</strong> key), and the visual pulses in time. While a song with a BPM is live, the visualizer follows the song&apos;s beat; switch <strong>Follow song</strong> to <strong>Own BPM</strong> to keep it separate.</li>
              <li><strong>Pulse</strong> — switch the beat flashes off without losing the BPM or Autopilot.</li>
              <li><strong>Mic</strong> — let the visual react to the sound in the room. With no BPM set, kicks and strong hits make it pulse; with a BPM, the pulse stays on the BPM and the mic drives the movement and glow. Choose the microphone once, next to the <strong>Mic</strong> switch or in Settings; every visualizer uses it.</li>
              <li><strong>Favourites</strong> — save a look with the star tab and export or import looks to share them.</li>
            </ul>
            <Figure
              src="/screenshots/docs/visualizer.png"
              alt="Visualizer tab with the Aurora look applied to Amazing Grace."
              caption="The Aurora look behind a song. Tap, Pulse, BPM, and Follow song sit in the toolbar."
              width={2880}
              height={1760}
            />
          </>
        ),
      },
      {
        id: "overlays",
        title: "Overlays",
        body: (
          <>
            <p>
              Overlays are pictures that sit on top of every slide, such as your church logo, a watermark,
              or a sermon series graphic. They live in the <strong>Overlay</strong> tab under the slides.
            </p>
            <ul>
              <li><strong>Add</strong> — click <strong>Import</strong> to add pictures (PNG with a transparent background works best), then click one to put it on the screens.</li>
              <li><strong>Place it</strong> — select an overlay to set its <strong>X</strong> and <strong>Y</strong> position, <strong>Size</strong> and <strong>Opacity</strong>.</li>
              <li><strong>Which screens</strong> — tick <strong>Audience</strong>, <strong>Stage</strong>, or both.</li>
              <li><strong>Hide, Lock and Remove</strong> — hide an overlay for a moment without losing its place, lock it so it can&apos;t be moved by accident, or click <strong>Remove from Live</strong>. The clear button takes every overlay off at once.</li>
              <li><strong>Per item</strong> — overlays chosen while a plan item is open can be kept on that item with <strong>Update Plan Item</strong>. Exported plans bring their overlays along.</li>
              <li><strong>Shift+O</strong> hides or shows the overlay layer during the service.</li>
            </ul>
          </>
        ),
      },
      {
        id: "slide-transitions",
        title: "Slide transitions",
        body: (
          <>
            <p>
              Choose how text animates between slides from the transition picker in the workspace toolbar.
              It applies to the audience preview and every live output.
            </p>
            <div className={styles.quickGrid}>
              <article className={styles.quickCard}>
                <h3>Transition Types</h3>
                <ul>
                  <li><strong>Cut</strong> — instant change.</li>
                  <li><strong>Fade</strong>, <strong>Dissolve</strong>, <strong>Fade Up</strong>, <strong>Fade Down</strong> — soft changes.</li>
                  <li><strong>Carousel</strong> — for songs: the live words in the middle, the last slide faint above and the next one faint below, rolling up as you go on. Best with two lines a slide. Everything else fades.</li>
                  <li><strong>Slide Left / Right / Up / Down</strong> — text slides in from a side.</li>
                  <li><strong>Zoom In</strong>, <strong>Zoom Out</strong> — text scales in or out.</li>
                  <li><strong>Flip</strong>, <strong>Bounce</strong>, <strong>Blur</strong> — livelier changes.</li>
                </ul>
              </article>
              <article className={styles.quickCard}>
                <h3>How It Works</h3>
                <ul>
                  <li>Transitions apply to the <strong>text layer</strong>; backgrounds change on their own.</li>
                  <li>Saving a plan item keeps its transition, so each item can bring back its own.</li>
                  <li>Use <strong>Cut</strong> for fast-moving moments and <strong>Fade</strong> for a calm feel.</li>
                </ul>
              </article>
            </div>
          </>
        ),
      },
      {
        id: "live-inputs",
        title: "Live inputs",
        body: (
          <>
            <p>
              Put a camera or an NDI video source behind the lyrics, such as the worship leader on stage or
              a feed from your video team. Open the <strong>Live</strong> tab under the slides.
            </p>
            <ul>
              <li><strong>Sources</strong> — cameras connected to the computer and NDI sources on the network are listed. Click <strong>Refresh</strong> if one was connected after StageFlo opened. The first time, the computer asks for permission to use the camera.</li>
              <li><strong>Background</strong> — click a source to show it behind the current song or passage; click it again to remove it.</li>
              <li><strong>Preview</strong> — check a source on its tile before putting it on the screens. You can preview another NDI camera while one is live, without disturbing it.</li>
              <li><strong>As a layer</strong> — with the slide editor open, clicking a source adds it to the slide as a layer you can move and size, such as a picture-in-picture box.</li>
            </ul>
            <div className={styles.callout}>
              Live inputs can&apos;t be used behind a picture or video item, which already fills the screen.
            </div>
          </>
        ),
      },
    ],
  },
  {
    title: "Screens",
    topics: [
      {
        id: "set-up-screens",
        title: "Set up your screens",
        body: (
          <>
            <div className={styles.callout}>
              Prefer pictures? Follow the step-by-step guides:{" "}
              <Link href="/guides/set-up-screens/">Set up your screens</Link>,{" "}
              <Link href="/guides/livestream-look/">Give the livestream its own look</Link> and{" "}
              <Link href="/guides/stage-layout/">Give the band its own stage screen</Link>.
            </div>
            <p>
              Do this once for your room, before the first service. Everything is in{" "}
              <strong>Settings → Screens</strong>. Every connected screen has one line, and you choose what it shows:
            </p>
            <ul>
              <li><strong>Audience</strong> — the main screens for the congregation.</li>
              <li><strong>Stage</strong> — the confidence monitor for the preacher, singers and band.</li>
              <li><strong>Lower Third</strong> — the words along the bottom of a livestream, also as a link for OBS.</li>
              <li><strong>Center Stage</strong> — a screen behind the team, with the text in a band.</li>
            </ul>
            <ol>
              <li><strong>Connect the screens</strong> to the computer and set them up in your computer&apos;s display settings as separate displays, not mirrored. Click <strong>Find Screens Again</strong> if one doesn&apos;t appear.</li>
              <li><strong>Find out which is which.</strong> Click <strong>Show Numbers on Screens</strong>: every screen shows its number. Click it again to hide them. Two screens of the same model also get their number after the name.</li>
              <li><strong>Choose what each screen shows</strong> in the list on its line: Audience, Stage, Lower Third, Center Stage or Nothing. The list beside it chooses its look.</li>
              <li><strong>With two Audience screens</strong> (or two of another kind), choose how they work together: <strong>Same picture</strong>, <strong>One wide picture</strong> across them, or <strong>Edge blend</strong> for overlapping projectors. The arrows set their order, left to right.</li>
              <li><strong>Fit the picture</strong> under <strong>More</strong>, which shows when you point at a screen: <strong>Picture size</strong>, a <strong>Tint</strong> to match projectors, <strong>Cut corners</strong> to hide a corner that spills off the screen, and a <strong>Test Pattern</strong>. You can also give the screen a name.</li>
              <li><strong>Press Apply.</strong> It shows after a change, with <strong>Undo All</strong> beside it. Nothing on the screens changes until you press it, so nothing jumps while you set up.</li>
            </ol>
            <p>
              StageFlo remembers each screen, even when the computer numbers it differently after a restart, so
              everything comes back where you put it. To swap two screens, change their two lists and press{" "}
              <strong>Apply</strong>. A yellow note warns when two things are on one screen, as one would cover the
              other.
            </p>
            <div className={styles.callout}>
              <strong>A typical church:</strong> Audience on the projector (or two projectors with <strong>Same
              picture</strong>), Stage on a monitor at the front of the stage, and Audience turned on under{" "}
              <strong>Streaming</strong> with a <strong>Livestream</strong> look for the stream. Singers without a
              monitor use the stage link on their phones; see <a href="#settings-remote">Remote Control</a>.
            </div>
          </>
        ),
      },
      {
        id: "outputs",
        title: "What each output is for",
        body: (
          <>
            <ul>
              <li><strong>Audience</strong> — the congregation&apos;s screens for lyrics, scripture, and media, on one screen or several.</li>
              <li><strong>Stage</strong> — the confidence monitor with the current and next slide, clock, timers and the plan section, in a layout per stage screen.</li>
              <li><strong>Lower Third</strong> — the words along the bottom of a livestream, as a screen or a browser source for OBS.</li>
              <li><strong>Center Stage</strong> — a screen behind the team with the text in a band.</li>
              <li><strong>NDI</strong> — any output can also go out as an NDI stream, with its own look.</li>
              <li><strong>Stage link</strong> — open the team address on any phone; singers see the live words without a monitor.</li>
              <li><strong>Layer Controls</strong> — Black, Clear, and Restore controls for instant live transitions.</li>
            </ul>
          </>
        ),
      },
      {
        id: "settings-screens",
        title: "Screens",
        body: (
          <>
            <p>
              What each connected screen shows, all on one page. Found in Settings → Screens. For a first setup, follow <a href="#set-up-screens">How to: Set Up Your Screens</a>.
            </p>
            <div className={styles.quickGrid}>
              <article className={styles.quickCard}>
                <h3>What each screen shows</h3>
                <p>One line for each screen: Audience, Stage, Lower Third, Center Stage or Nothing, and its look or layout. <strong>Show Numbers on Screens</strong> shows each screen&apos;s number on the screen itself.</p>
              </article>
              <article className={styles.quickCard}>
                <h3>More</h3>
                <p>Point at a screen for <strong>More</strong>: a live preview of what is on it, its name, <strong>Edit look…</strong>, picture size, tint, <strong>Cut corners</strong> and the test pattern. <strong>Also show here</strong> puts a second thing on the same screen.</p>
              </article>
              <article className={styles.quickCard}>
                <h3>Two or more of a kind</h3>
                <p>Same picture, One wide picture, or Edge blend with the overlap in pixels. The arrows set the order. With Same picture, each screen can have its own look.</p>
              </article>
              <article className={styles.quickCard}>
                <h3>When the screen is cleared</h3>
                <p>What Audience shows then (also NDI and Center Stage): nothing, a colour, pictures and videos that take turns, or a visualizer. Click <strong>Change…</strong>. The preview&apos;s <strong>Cleared</strong> shows it.</p>
              </article>
              <article className={styles.quickCard}>
                <h3>Streaming</h3>
                <p>The lower third link for OBS and its live style, and an NDI switch for each kind of screen, with a source name and framerate. The Audience stream can have its own look, such as Livestream.</p>
              </article>
            </div>
            <div className={styles.callout}>
              Which screen shows what, and its look, wait for <strong>Apply</strong>. What shows when cleared, and NDI
              on or off, change at once. A screen that is
              unplugged stays in the list until you click <strong>Forget</strong>.
            </div>
            <Figure
              src="/screenshots/docs/settings-screens.png"
              alt="Settings, Screens: one line for each connected screen, with what it shows and its look."
              caption="Settings → Screens: one line for each screen."
              width={1920}
              height={1400}
            />
          </>
        ),
      },
      {
        id: "settings-display",
        title: "Looks",
        body: (
          <>
            <p>
              A <strong>look</strong> is how an output shows the slides: which lines, in which fonts, sizes and
              colours, where on the screen, and over what background. Every output starts from{" "}
              <strong>Standard</strong>; give one its own look when it needs to differ, such as a livestream that
              shows only the main language over a transparent background. Found in Settings → Looks.
            </p>
            <ul>
              <li><strong>Text size</strong> — one slider for all languages together.</li>
              <li><strong>A font for each language</strong> — such as Malayalam, Hindi and English, used in every look.</li>
              <li><strong>Lines shown</strong> — the main, second and third language, the reference and the version name, each on or off. The main line is a song&apos;s own language and the main Bible version.</li>
              <li><strong>Text colour, Text position and Background</strong> — one colour for all languages, with the second and third a little softer.</li>
              <li><strong>More text options</strong> — font, size, bold and colour for each line, alignment, text style (plain, bars, a panel or a frame), and <strong>Reset…</strong>.</li>
              <li><strong>Undo</strong> — at the top right after a change. It takes back one change at a time while Settings is open.</li>
              <li><strong>Extra looks</strong> — listed at the bottom. <strong>+ New look</strong> opens templates: Livestream, Green screen, Side screens, Text at the top, Main language only, Confidence, High contrast and more. A look&apos;s page lists only what is <strong>Different from Standard</strong>; <strong>Also change</strong> adds something, and the <strong>X</strong> makes it the same as Standard again.</li>
              <li><strong>When cleared</strong> — a look with a colour or transparent background can keep it when the screen is cleared, so a keyed livestream doesn&apos;t suddenly show the standby picture.</li>
              <li><strong>Compare with Standard</strong>, under the preview, shows a look beside Standard. Choose where a look is used in <a href="#settings-screens">Screens</a>.</li>
            </ul>
            <p>
              Default sizes are 84 for the main language, 72 and 60 for the second and third, 36 for the reference
              and 28 for the version name, on a 1920×1080 slide; longer text shrinks to fit. A warning appears if the
              reference is nearly as large as the main text.
            </p>
            <Figure
              src="/screenshots/docs/settings-display.png"
              alt="Settings, Looks: a sample Malayalam and English slide, with one text size and a font for each language."
              caption="Settings → Looks, with its tabs for Audience, Stage and Lower Third."
              width={1920}
              height={1400}
            />
          </>
        ),
      },
      {
        id: "settings-stage",
        title: "Stage layouts",
        body: (
          <>
            <p>
              The stage screen is the confidence monitor for the preacher, singers and band. Each stage screen can
              have its own <strong>layout</strong>, such as a <strong>Band monitor</strong> with chords and a{" "}
              <strong>Pulpit</strong> screen with the next slide. Layouts are made in Settings → Looks → <strong>Stage</strong>,
              under <strong>Extra layouts</strong>, and chosen for each stage screen in <strong>Settings →
              Screens</strong>.
            </p>
            <ul>
              <li><strong>Template</strong> — <em>Classic</em> (full detail), <em>Focus</em> (larger text), or <em>Compact</em> (current slide only).</li>
              <li><strong>Accent colour</strong> — highlight colour for the current panel.</li>
              <li><strong>Clock</strong> and <strong>Stage Timer</strong> — a live clock (12 or 24 hour) and the running timer. A section&apos;s clock takes the timer slot when no timer runs.</li>
              <li><strong>Next Slide</strong> — preview the upcoming slide (not in Compact).</li>
              <li><strong>Info Panel</strong> — operator notes and context.</li>
              <li><strong>Chords</strong> — chord rows when songs have chords.</li>
              <li><strong>Song Info</strong> and <strong>BPM Pulse</strong> — the song&apos;s number, key and BPM, such as <strong>#10001 · G · 120 BPM</strong>, and its beat.</li>
              <li><strong>Plan Section</strong> — a strip under the top bar: <strong>WORSHIP · 2 of 3 · Next: Bible Readings</strong>, with the section&apos;s note.</li>
              <li><strong>When cleared</strong> — black, or the clock and timers.</li>
            </ul>
            <p>
              The stage link and the music director page use the <strong>Stage</strong> layout. A word sent from Word
              study with <strong>Stage</strong> shows as a card on the stage screen only. See <a href="#word-study">Word Study</a>.
            </p>
            <Figure
              src="/screenshots/docs/stage-view.png"
              alt="Stage view showing the live verse of Amazing Grace, the next verse, key, and BPM."
              caption="The stage view: the live verse, the next one, key and BPM, clock, timer, and message."
              width={2560}
              height={1440}
            />
          </>
        ),
      },
      {
        id: "settings-lowerthird",
        title: "Lower third",
        body: (
          <>
            <p>
              The lower third puts the words along the bottom of a livestream. Choose which style is live, and copy
              the links for OBS, in <strong>Settings → Screens → Streaming</strong>. How each style looks is changed in{" "}
              <strong>Settings → Looks → Lower Third</strong>.
            </p>
            <ul>
              <li><strong>Style</strong> — such as Glass, Strip or Side Fade, each with its own look.</li>
              <li><strong>Font and colours</strong> — typeface, primary and secondary colours, and panel opacity.</li>
              <li><strong>Position</strong> — how far from the bottom of the frame, and whether the second line shows.</li>
              <li><strong>Background for keying</strong> — Transparent, or a solid key colour for switchers that expect one.</li>
            </ul>
            <p>
              A word study word shown on the screens appears in the lower third too: the original word and its
              meaning, with <strong>loved · John 3:16 · Strong&apos;s G25</strong> below.
            </p>
            <div className={styles.callout}>
              In OBS, add a Browser Source and paste the <strong>Static</strong> link from Settings → Screens → Lower Third. It
              follows the style you choose and updates as slides change — no re-linking needed between services.
            </div>
            <h3>Osee GoStream switchers</h3>
            <p>
              For switchers with a web browser, such as the Duet 8 ISO. In <strong>Settings → Screens → Streaming</strong>,
              open <strong>Osee GoStream switcher</strong>, type the switcher&apos;s IP address, choose which link to
              send and click <strong>Connect</strong>. On the switcher, set a media player to <strong>Browser</strong>.
              StageFlo sends the link again if a restart leaves it blank, and leaves another web page alone.
            </p>
          </>
        ),
      },
    ],
  },
  {
    title: "Phones, remotes and keys",
    topics: [
      {
        id: "settings-remote",
        title: "Phone remote",
        body: (
          <>
            <p>
              Found in Settings → Phones. Control slides from any phone, tablet, or browser and show a
              stage monitor on any screen.
            </p>
            <div className={styles.quickGrid}>
              <article className={styles.quickCard}>
                <h3>Church Wi-Fi</h3>
                <p>
                  Phones on the same Wi-Fi scan <strong>Scan to join</strong>: the address opens a page with the{" "}
                  <strong>Stage link</strong> (<code>/stage</code>) for singers and band, the{" "}
                  <strong>Music director</strong> page (<code>/md</code>) and the <strong>Phone remote</strong>{" "}
                  (<code>/remote</code>). <strong>Copy link</strong> beside each one copies its address.
                </p>
              </article>
              <article className={styles.quickCard}>
                <h3>Internet</h3>
                <p>
                  Gives you a link that works anywhere, such as <code>your-church.stageflo.app</code>. Click{" "}
                  <strong>Rename</strong> to choose its name. If your own link can&apos;t start, StageFlo uses a
                  temporary one, marked <strong>For today</strong>.
                </p>
              </article>
            </div>
            <div className={styles.callout}>
              <strong>PINs</strong> — one PIN opens every page, shown on the Phones page; click{" "}
              <strong>Change</strong> for one of your own. Turn off <strong>Same PIN for every page</strong> to give
              each page its own, so that singers can&apos;t open the phone remote. If you used different PINs before,
              they stay. Over the internet every page always asks for it, and this
              can&apos;t be turned off. <strong>PIN on Wi-Fi too</strong> asks for it on the church network as well, and the
              switch beside a page&apos;s name turns that page off. Stream Deck buttons keep working when the phone
              remote is off. The stage link only ever
              reads; it never runs the slides.
            </div>
            <h3>On the Phone</h3>
            <ul>
              <li><strong>Control</strong> — the slides of what is open, with previous, <strong>Live</strong> and next. Tap a slide to jump to it. The header shows the item, the slide count, and a song&apos;s number, key and BPM, with buttons to clear the screen, close the outputs, and send a stage message.</li>
              <li><strong>Next item</strong> — when a plan item is open, <strong>Next: …</strong> above the Live button opens the next item in the plan, ready to go live. It lights up on the item&apos;s last slide, so a whole service can run from the phone.</li>
              <li><strong>Timers</strong> — tap the <strong>Timer</strong> box at the top to start, pause or reset any timer, such as the sermon countdown. Timers are created in StageFlo; see <a href="#timers">Timers</a>.</li>
              <li><strong>Plan</strong> — pick a plan and tap an item to open it; the phone moves to Control, ready to go live.</li>
              <li><strong>Bible</strong> — search like the app (with <strong>Did you mean</strong>): press Enter to search and × to clear. Switch between <strong>Books</strong>, <strong>Recent</strong> and <strong>Bookmarks</strong> (the verses starred in StageFlo). Version sets open from the <strong>⋯</strong> beside the search box.</li>
              <li><strong>The verse card</strong> — pick a book, chapter and verse in Books to read it, then tap <strong>Show</strong> or <strong>Word study</strong>, or use <strong>+ Plan</strong>, <strong>Copy</strong> and <strong>Bookmark</strong> underneath.</li>
              <li><strong>⋯ on a verse</strong> — in the search results, Recent and Bookmarks: copy it, bookmark it, open it in Books, see its cross references, or open <strong>Word study</strong>.</li>
              <li><strong>Songs</strong> — search by title, lyrics or number, search online and add songs to the library, or save a song from pasted lyrics with <strong>+ New</strong>. Open a song to tap any line live.</li>
              <li><strong>Media</strong> and <strong>Slides</strong> — tap a picture, video or slide deck to open it, ready to go live.</li>
              <li><strong>+ Plan</strong> — songs, verses, media and slides each have a <strong>+ Plan</strong> button that adds them to the open plan.</li>
            </ul>
            <h3>Reading on a Phone</h3>
            <p>These apply to the stage link (<code>/stage</code>), the remote and the music director page.</p>
            <ul>
              <li><strong>Hold the lyrics still</strong> — the auto-scroll button at the top right of the lyrics turns following off, so you can read ahead; only the live slide&apos;s number moves. Turn it on to jump back to the live slide. Each phone remembers its choice.</li>
              <li><strong>Both scripts</strong> — songs show their own script (Malayalam, Hindi, Tamil…) followed by the English transliteration, at the same size, even when the projector shows only one of them.</li>
              <li><strong>Chords</strong> — with chords on, each chord sits over the syllable where it changes, and long lines wrap word by word.</li>
              <li><strong>Colours</strong> — the live slide&apos;s number is green when live, blue when not yet live, and red when the screen is black.</li>
              <li><strong>Beat</strong> — when a song with a BPM is live, a dot by the key and BPM flashes on every beat, in step with every other screen.</li>
              <li><strong>Home screen</strong> — add the stage link, remote or music director page to the phone&apos;s home screen to open it full screen, like an app.</li>
            </ul>
            <div className={styles.callout}>
              The Remote Slides tab supports manual scrolling. When you scroll by hand, StageFlo pauses
              automatic active-slide scrolling briefly, then resumes following the live slide.
            </div>
            <Figure
              src="/screenshots/docs/settings-remote.png"
              alt="Settings, Phones: one Scan to join code, and the stage link, music director and phone remote with their PINs."
              caption="Settings → Phones. One code for the whole team, and each page with its PIN and link."
              width={1920}
              height={1400}
            />
            <div className={styles.phoneRow}>
              <Figure
                src="/screenshots/docs/remote.png"
                alt="Phone remote showing the live song with previous, Live, and next buttons."
                caption="The remote's Control tab follows the live slide."
                width={780}
                height={1688}
              />
              <Figure
                src="/screenshots/docs/remote-songs.png"
                alt="Phone remote song search finding Amazing Grace by its song number."
                caption="Search songs by title, lyrics, or song number."
                width={780}
                height={1688}
              />
            </div>
          </>
        ),
      },
      {
        id: "music-director",
        title: "Music director page",
        body: (
          <>
            <p>
              The music director page gives your band leader the live song with chords, the plan, and the
              key and BPM controls on their own phone. Open <code>/md</code> from the remote address and
              enter the PIN. Turn the page on in Settings → Phones; the PIN shows there.
            </p>
            <ul>
              <li><strong>Song number</strong> — the live song&apos;s VerseVIEW or CCLI number shows before its title, such as <strong>#10001 · Aa Inba Illame</strong>.</li>
              <li><strong>Key and BPM</strong> — change the key or BPM for the live song or for songs later in the plan.</li>
              <li><strong>Tap</strong> — tap the beat so every screen&apos;s pulse lines up with the band.</li>
              <li><strong>Separate access</strong> — this page never runs the slides. Turn off <strong>Same PIN for every page</strong> to give it a PIN of its own.</li>
              <li><strong>Stage message</strong> — send a note to the stage display, such as a cue for the band. See <a href="#stage-message">Stage Message</a>.</li>
              <li>If the operator locks key and BPM, the music director&apos;s taps still line up the beat but leave the BPM alone.</li>
            </ul>
            <div className={styles.phoneRow}>
              <Figure
                src="/screenshots/docs/music-director.png"
                alt="Music director page showing Amazing Grace with chords, key, BPM, and Tap."
                caption="The live song with chords, key, BPM, and Tap."
                width={780}
                height={1688}
              />
            </div>
          </>
        ),
      },
      {
        id: "remote-stage-view-over-internet",
        title: "Phones over the internet",
        body: (
          <>
            <p>
              Use this when your musicians or speakers are outside your local network. StageFlo can
              generate a public link via Cloudflare Tunnel so remote users can access both stage view and
              controller securely.
            </p>
            <div className={styles.quickGrid}>
              <article className={styles.quickCard}>
                <h3>How to Share</h3>
                <ol>
                  <li>Open Settings → Phones.</li>
                  <li>Turn on <strong>Internet</strong>.</li>
                  <li>Show the <strong>Internet</strong> code, or copy the link.</li>
                  <li>Give the team the PIN. If only your operators should run the slides, turn off <strong>Same PIN for every page</strong> first and give each group the PIN of its page.</li>
                </ol>
              </article>
              <article className={styles.quickCard}>
                <h3>Good to Know</h3>
                <ul>
                  <li>Your link stays the same every week. If you rename it, the old address stops working and printed codes have to be made again.</li>
                                    <li>If your own link can&apos;t start, StageFlo uses a temporary <code>trycloudflare.com</code> one until it closes.</li>
                  <li>Treat this link as a live control surface during service time.</li>
                  <li>Every page asks for its PIN over the internet, also when you never set one: StageFlo makes one for you.</li>
                </ul>
              </article>
            </div>
            <div className={styles.callout}>
              Best practice: share <code>/stage</code> broadly, but share <code>/remote</code> only with
              operators who should control slides.
            </div>
          </>
        ),
      },
      {
        id: "bitfocus-presenter-remotes",
        title: "Bitfocus and presenter remotes",
        body: (
          <>
            <p>
              StageFlo can also be driven from Bitfocus Companion, Stream Deck through Companion, or a
              standard PowerPoint-style presenter stick.
            </p>
            <div className={styles.quickGrid}>
              <article className={styles.quickCard}>
                <h3>Bitfocus Companion</h3>
                <p>
                  In Companion, add the <strong>Generic HTTP Requests</strong> connection. Create one
                  button per command and use <code>GET</code> requests to the StageFlo computer on port{" "}
                  <code>50111</code>.
                </p>
                <ul>
                  <li><code>/remote/companion/next</code> — next slide</li>
                  <li><code>/remote/companion/prev</code> — previous slide</li>
                  <li><code>/remote/companion/go-live</code> — send preview live to projector</li>
                  <li><code>/remote/companion/go-live-stage</code> — send preview live to stage</li>
                  <li><code>/remote/companion/black</code> — black screen</li>
                  <li><code>/remote/companion/clear</code> — clear screen</li>
                  <li><code>/remote/companion/close-outputs</code> — close projector and stage outputs</li>
                  <li><code>/remote/companion/close-projector</code> — close the projector output only</li>
                  <li><code>/remote/companion/close-stage</code> — close the stage output only</li>
                  <li><code>/remote/companion/stage-message</code> — show a message on the stage display</li>
                </ul>
              </article>
              <article className={styles.quickCard}>
                <h3>Presenter Stick</h3>
                <p>
                  Most USB or Bluetooth presenter sticks act like a keyboard. Keep the StageFlo main
                  window focused and use the clicker normally.
                </p>
                <ul>
                  <li><strong>Next</strong> — <code>Space</code>, <code>ArrowRight</code>, <code>ArrowDown</code>, or <code>PageDown</code></li>
                  <li><strong>Previous</strong> — <code>ArrowLeft</code>, <code>ArrowUp</code>, or <code>PageUp</code></li>
                  <li><strong>Go live</strong> — <code>G</code> or <code>Enter</code></li>
                  <li><strong>Black screen</strong> — <code>B</code> or <code>.</code>, matching PowerPoint-style blank/black behavior</li>
                  <li><strong>Clear screen</strong> — <code>C</code> or <code>Escape</code></li>
                </ul>
              </article>
            </div>
            <div className={styles.callout}>
              Full Companion URL example:{" "}
              <code>http://192.168.1.25:50111/remote/companion/next</code>. Replace the IP address with
              the StageFlo computer shown in Settings → Phones.
            </div>
            <div className={styles.callout}>
              If Remote PIN protection is enabled, add <code>?pin=1234</code> to the URL or send an{" "}
              <code>X-StageFlow-Pin</code> header from Companion. <code>previous</code>, <code>back</code>,{" "}
              <code>blank</code>, <code>blackout</code>, <code>go-live</code>, and <code>live</code> also work as
              command names. Keep the remote port on a trusted local
              network unless you intentionally enable StageFlo&apos;s public remote link.
            </div>
          </>
        ),
      },
      {
        id: "settings-shortcuts",
        title: "Hotkeys",
        body: (
          <>
            <p>
              Change the keys for live control in Settings → Advanced → Keyboard shortcuts. Click + on any action to add a key, or
              × to remove one. Reset restores the defaults.
            </p>
            <div className={styles.quickGrid}>
              <article className={styles.quickCard}>
                <h3>Slides &amp; Outputs</h3>
                <ul>
                  <li><strong>Next slide</strong> — Space, →, ↓, Page Down</li>
                  <li><strong>Previous slide</strong> — ←, ↑, Page Up</li>
                  <li><strong>Go live audience</strong> — G or Enter</li>
                  <li><strong>Go live stage</strong> — S</li>
                  <li><strong>Black screen</strong> — B or .</li>
                  <li><strong>Clear screen</strong> — C or Escape</li>
                  <li><strong>Lock outputs</strong> — Cmd/Ctrl+L</li>
                  <li><strong>Restore outputs</strong> — Cmd/Ctrl+R</li>
                  <li><strong>Close outputs</strong> — no key by default</li>
                </ul>
              </article>
              <article className={styles.quickCard}>
                <h3>Layers &amp; Beat</h3>
                <ul>
                  <li><strong>Background</strong> — Shift+B</li>
                  <li><strong>Media</strong> — Shift+M</li>
                  <li><strong>Text</strong> — Shift+T</li>
                  <li><strong>Timer</strong> — Shift+K</li>
                  <li><strong>Overlay</strong> — Shift+O</li>
                  <li><strong>Dim background</strong> — Shift+D</li>
                  <li><strong>Text backing</strong> — Shift+P</li>
                  <li><strong>Tap beat</strong> — T</li>
                </ul>
              </article>
            </div>
            <div className={styles.callout}>
              Hotkeys are ignored while you type in a text box. To turn all of them off, use the Hotkeys
              button at the top of the main window or the switch in Settings → Advanced → Keyboard shortcuts. Two actions can&apos;t share a key: StageFlo tells you where it&apos;s already used.
            </div>
            <Figure
              src="/screenshots/docs/settings-hotkeys.png"
              alt="Settings, Advanced, Keyboard shortcuts: next slide, previous slide, go live, black, and clear with their keys."
              caption="Settings → Advanced → Keyboard shortcuts."
              width={1920}
              height={1400}
            />
          </>
        ),
      },
    ],
  },
  {
    title: "Your library",
    topics: [
      {
        id: "library-backups",
        title: "Library and backups",
        body: (
          <>
            <p>
              Settings → Backup is for keeping a copy of your library, moving it to another computer and
              bringing it back. The library folder and the weekly backup switch are in Settings → Advanced.
            </p>
            <div className={styles.quickGrid}>
              <article className={styles.quickCard}>
                <h3>Library Folder</h3>
                <p>
                  StageFlo can store plans, songs, custom slides, and managed media in a folder you choose.
                  You can place that folder in Google Drive, OneDrive, Dropbox, an external drive, or a
                  network share so another PC can use the same library after sync completes.
                </p>
              </article>
              <article className={styles.quickCard}>
                <h3>One PC at a Time</h3>
                <p>
                  Shared folders are designed for moving between machines, not for live multi-user editing.
                  StageFlo uses a library lock and warns or blocks opening when another app instance appears
                  to be using the same library, which helps prevent cloud-sync conflicts.
                </p>
              </article>
              <article className={styles.quickCard}>
                <h3>Changing Libraries</h3>
                <p>
                  Choosing a new library shows progress while StageFlo validates the folder and prepares the
                  database. If the folder already contains a StageFlo library, StageFlo can use it after the
                  current app exits cleanly. Restart the app to open the selected library.
                </p>
              </article>
              <article className={styles.quickCard}>
                <h3>Recovery</h3>
                <p>
                  If the database is missing, invalid, or unreachable, StageFlo should show a recoverable
                  error instead of crashing. Reconnect the drive or cloud folder, choose another valid library,
                  or return to the default local library.
                </p>
              </article>
            </div>
            <h3>Weekly Backup</h3>
            <p>
              StageFlo backs up your songs, plans, slides, Bibles and settings by itself once a week, never while you
              are live, and keeps the last three. Pictures and videos are not in it. Click <strong>Change…</strong>{" "}
              to keep them on a USB stick or in OneDrive, in case the computer breaks, or <strong>Back Up Now</strong> to
              make one yourself. If that folder can&apos;t be used, the backup is saved on this computer instead.
              If you have StageFlo from the Microsoft Store, uninstalling it also deletes your library, so make a
              backup first.
            </p>
            <h3>Bring Back a Backup</h3>
            <p>
              Click <strong>Choose File…</strong>. Your own songs, slides and plans stay, and what is missing is added.
              StageFlo saves your library as it is first, and it can&apos;t be done while the screens are on.
            </p>
            <h3>File Types</h3>
            <ul>
              <li><strong>Portable Plan Export (.sfplan)</strong> — exports the selected plan plus everything needed to open that plan on another PC, including songs, custom slides, overlays, song media and the Bible verse look. On another computer, verses use an installed translation when the original one is missing.</li>
              <li><strong>Backup (.sfbackup)</strong>, from <strong>Back Up Now</strong> and the weekly backup — plans, songs, Bible data, settings, custom slides, and media references. It does not include the media files themselves.</li>
              <li><strong>Everything (.sfportable)</strong>, from <strong>Save Everything…</strong> — everything in a backup plus local media, backgrounds, and overlays, for moving to another PC.</li>
              <li><strong>Gather media</strong> (Settings → Advanced → Media clean-up) — copies old local file references into the selected library folder so another PC can use them from the shared library.</li>
              <li><strong>Remove files nothing uses</strong> (same place) — media, backgrounds and overlays you delete are removed from the library folder once nothing has used them for a week. Choose <strong>Clean Up</strong> to do it now; StageFlo shows how much space it will free first.</li>
            </ul>
            <div className={styles.callout}>
              Large media files can make backups slow and heavy. For large libraries, keep the active
              library in a synced folder and use full backups as restore points rather than exporting them
              after every service.
            </div>
            <Figure
              src="/screenshots/docs/settings-backup.png"
              alt="Settings, Backup: the last backup, moving to another computer, and bringing back a backup."
              caption="Settings → Backup."
              width={1920}
              height={1400}
            />
          </>
        ),
      },
      {
        id: "reports",
        title: "What StageFlo reports",
        body: (
          <>
            <p>
              StageFlo sends two small reports to its makers, with a random number for your computer. They don&apos;t
              carry your songs, plans or slides, or anything said in a service. Each has its own switch in{" "}
              <strong>Settings → Advanced → What StageFlo reports</strong>.
            </p>
            <ul>
              <li><strong>How StageFlo is used</strong> — the version, the kind of computer, how often it is opened, whether it is live, and whether the internet link works and its name.</li>
              <li><strong>When something goes wrong</strong> — the error message and where in StageFlo it happened. It can hold the name of a file on your computer.</li>
            </ul>
            <p>
              More is on the <Link href="/privacy/">privacy page</Link>.
            </p>
          </>
        ),
      },
    ],
  },
];
