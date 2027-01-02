import Link from "next/link";
import type { ReactNode } from "react";

/** Newest first. Add a release at the top. */
export const releases: { version: string; notes: ReactNode }[] = [
  {
    version: "2.4.2",
    notes: (
      <>
            <ul>
              <li><strong>Bible book names in Tamil, Kannada and Marathi</strong> — with a Bible in that language as your main version, turn on <strong>Book names in Tamil</strong> (or Kannada, or Marathi) in the Bible filters. The book list, the screens and the phone remote then show them. Recent verses and plans still show the English names.</li>
              <li><strong>English listening hears the first word after a pause</strong> — often the name of the book. Before, “Genesis chapter one” could be heard as “chapter one”. This also helps when English is ticked beside another language. It uses somewhat more of the computer&apos;s processor than before. See <Link href="/guides/voice-to-verse/">Let StageFlo find the verses</Link>.</li>
              <li><strong>AI search needs far less memory</strong> — and holds up the app less. The songs and verses it finds stay the same.</li>
              <li><strong>Connect the Claude app works on Windows</strong> — Claude opens by itself and asks to install StageFlo. See <Link href="/guides/connect-claude/">Let Claude build the plan</Link>.</li>
              <li><strong>Searching on the phone remote</strong> — the songs and verses found are no longer hidden while the keyboard is open.</li>
              <li><strong>Verses and keys</strong> — asking for a verse again after moving on shows that verse. Cmd+Enter (Ctrl+Enter on Windows) adds a verse to the open plan instead of putting it on the screens, and Enter on <strong>Keep editing</strong> keeps your work.</li>
              <li><strong>Your library opens more reliably</strong> — also after StageFlo was stopped in the middle of a save in a folder you chose, and without a false “opened on another computer” when a Mac changes its name.</li>
              <li><strong>Pictures</strong> — an NDI camera comes back after the computer restarts its graphics, and PowerPoint background pictures are kept.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.4.1",
    notes: (
      <>
            <ul>
              <li><strong>The next verse is ready while the preacher reads on</strong> — after two verses heard in a row, the one after them waits under <strong>Heard verses</strong> with its own <strong>Send live</strong> button. It lights up when StageFlo hears the preacher start it. Nothing goes on the screens until you click. This is in the main app, not on the phone pages yet. See <Link href="/guides/voice-to-verse/">Let StageFlo find the verses</Link>.</li>
              <li><strong>More verses found in Kannada, Marathi, Tamil and Telugu</strong> — with fewer wrong ones, after trying them on ten more real sermons. It will still miss some and get some wrong, so read each one first.</li>
              <li><strong>The live preview in Settings → Screens</strong> — connects again by itself if no picture comes.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.4.0",
    notes: (
      <>
            <ul>
              <li><strong>Listening in five more languages</strong> — Hindi, Telugu, Tamil, Kannada and Marathi, besides Malayalam and English. StageFlo lists the verses the preacher names or reads out, and you choose what to show. It will miss some and get some wrong, so read each one first. See <Link href="/guides/voice-to-verse/">Let StageFlo find the verses</Link>.</li>
              <li><strong>English beside any of them</strong> — one <strong>Download</strong> button fetches both languages, once. After that, listening works without the internet.</li>
              <li><strong>Seven free Bibles to download</strong> — Hindi, Telugu, Tamil, Malayalam, Kannada, Marathi and Spanish. The Hindi, Telugu, Tamil and Spanish ones replace the earlier downloads and are worded differently; the Bibles you already have stay as they are. See <Link href="/guides/add-bible/">Add a Bible</Link>.</li>
              <li><strong>Free Bibles in hundreds more languages</strong> — USFM and USFX files from eBible.org now open in StageFlo, zip file and all.</li>
              <li><strong>No lost first words</strong> — a verse named just as listening starts is now found.</li>
              <li><strong>More reliable speech downloads</strong> — if the usual website can&apos;t be reached, StageFlo uses its own copies and carries on from where it stopped.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.3.0",
    notes: (
      <>
            <ul>
              <li><strong>A new, calmer look</strong> — floating panels and softer movements, in the colours you know, on the phone pages too. What is on the church screens looks the same as before.</li>
              <li><strong>Settings has six pages</strong> — Screens, Looks, Songs &amp; Bible, AI &amp; Listening, Phones and Backup, with rarely used things under <strong>Advanced</strong>.</li>
              <li><strong>Screens and Looks are simpler</strong> — one line for each screen with what it shows, and one text size for every language, with the rest one click away. <strong>Undo</strong> takes back each change to a look. See <Link href="/guides/set-up-screens/">Set up your screens</Link>.</li>
              <li><strong>Listening finds more verses</strong> — also well-known verses and Bible stories told in the preacher&apos;s own words, marked <strong>Maybe</strong> because some will be wrong. Everything heard is in one place, <strong>Heard verses</strong>, and comes back after a restart. See <Link href="/guides/voice-to-verse/">Let StageFlo find the verses</Link>.</li>
              <li><strong>Service summary</strong> — a page with the songs and Bible verses that were on the screens, to correct, copy or save as a PDF. With a cloud AI key it can add the main points. See <Link href="/guides/all-settings/#listening">Listening and the service summary</Link>.</li>
              <li><strong>PowerPoints that follow their file</strong> — changes made in PowerPoint or OneDrive come in by themselves, but never while the slides are on the screens. See <Link href="/guides/all-settings/#slide-editor">Custom slides</Link>.</li>
              <li><strong>Weekly backup</strong> — StageFlo backs up your library by itself, never while you are live, and keeps the last three. The Backup page is simpler too, and bringing back a backup never adds a plan twice. See <Link href="/guides/backups/">Back up your library</Link>.</li>
              <li><strong>A new Phones page</strong> — one code to scan, and one line for each page with its link. One PIN opens all three, or give each page its own. Over the internet, every page now always asks for its PIN. PINs you already use still work, and phones on the church Wi-Fi are asked as before. See <Link href="/guides/team-phones/">Connect the team&apos;s phones</Link>.</li>
              <li><strong>Cloud AI has one switch</strong> — it now stays on until you turn it off. While it is on, the words of the sermon, never the sound, go to the AI company you chose. Singing and most prayer are left out, but a prayer during the sermon or a long announcement can still be sent.</li>
              <li><strong>Carousel, a new transition for songs</strong> — the live words in the middle, with the last and the next slide faint above and below.</li>
              <li><strong>Phones keep up with the live words</strong> — if you scroll while the slide changes, the page catches up by itself, and a timer or message no longer moves the words you are reading.</li>
              <li><strong>Undo, and fewer slips</strong> — bring back a plan item, heard verse or stage layout you removed. Overlays and backgrounds wait for Go Live, and quitting asks first while the screens are on.</li>
              <li><strong>Screens and timers come back</strong> — screens after a crash or an unplugged cable, and timers after a restart on the same day.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.2.2",
    notes: (
      <>
            <ul>
              <li><strong>See what is on the screens</strong> — while you preview something else, a green line in the preview panel says what everyone is looking at. Editing something you are only previewing never puts it on the screens.</li>
              <li><strong>Voice to verse shows both languages</strong> — with Malayalam and English both ticked, the box shows the words heard in each, on their own lines.</li>
              <li><strong>New versions of a PowerPoint</strong> — import the file again under the same name and choose <strong>Replace</strong>: your service plans use the new slides. Slides keep their own shape, such as 4:3, and hidden slides are left out. See <Link href="/guides/all-settings/#slide-editor">Custom slides</Link>.</li>
              <li><strong>Better song search</strong> — songs found online keep their verses and choruses apart, AI search is faster, and when the words are only in the lyrics, StageFlo shows you where.</li>
              <li><strong>Slide editor</strong> — arrow keys move the selected text, picture or timer, and undo works more reliably.</li>
              <li><strong>Escape</strong> closes an open right-click menu instead of clearing the screens.</li>
              <li><strong>Less in the way</strong> — the menus hold only what is useful, and cross references and Word study have left the preview panel. For Word study, right-click a verse.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.2.1",
    notes: (
      <>
            <ul>
              <li><strong>Follows the sermon&apos;s main passage</strong> — when the preacher says only &ldquo;verse 22&rdquo;, StageFlo offers it from the chapter being preached, even long after that chapter was read. A line such as <strong>Following Psalms 22</strong> shows which chapter that is. If it&apos;s the wrong one, press the <strong>X</strong>.</li>
              <li><strong>More passages found in Malayalam sermons</strong> — StageFlo understands more of the ways Psalms, Acts, Corinthians, Thessalonians and other books are heard, and more English beside Malayalam, such as &ldquo;verses one till twenty&rdquo;.</li>
              <li><strong>English stays on beside Malayalam</strong> — it no longer turns off as soon as listening starts. If the computer can&apos;t keep up with two languages, English rests for a few minutes and is then tried again.</li>
              <li><strong>Sermon mode reads the English too</strong> — with both languages ticked, the optional cloud AI gets the words heard in both. More text is sent, so it can cost a little more. The sound is still never sent.</li>
              <li><strong>Clearer microphone messages</strong> — a microphone that isn&apos;t connected is shown as not connected, with what is likely wrong. See <Link href="/guides/fix-a-problem/#microphone">Fix a problem</Link>.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.2.0",
    notes: (
      <>
            <ul>
              <li><strong>Voice to verse</strong> — StageFlo listens to the sermon and finds the verses. Press the microphone above the preview, tick the languages the preacher uses (Malayalam, English or both), and verses the preacher names or reads appear under <strong>Heard verses</strong>. Press <strong>Preview</strong> to look first, or <strong>Send live</strong> to show one. Nothing goes on the screens by itself. It works without the internet after one download per language, and the sound never leaves the computer.</li>
              <li><strong>Bible stories and the phone</strong> — well-known stories, such as David and Goliath, are offered as guesses marked <strong>Maybe</strong>. The phone remote has a <strong>Heard</strong> list with the same verses.</li>
              <li><strong>Sermon mode</strong> — optional. With your own API key from Claude, OpenAI or Gemini in <strong>Settings → AI assistant</strong>, StageFlo can also suggest verses said in the preacher&apos;s own words. It is always off when StageFlo opens. While it is on, the words of the sermon are sent to that company, never the sound, and the company charges your account.</li>
              <li><strong>AI assistant</strong> — connect the Claude desktop app in <strong>Settings → AI assistant</strong>, then ask it to find songs and verses, build a service plan or prepare slides. Claude asks before it changes what is live, and changes to a plan can be undone.</li>
              <li><strong>Osee GoStream switchers</strong> — StageFlo can put your lower third link on the switcher, and send it again when either one restarts.</li>
              <li><strong>Preview panel</strong> — the preview and Go Live stay in sight while you scroll, timers sit under Go Live, and cross references open as a pop-up.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.83 to 2.1.85",
    notes: (
      <>
            <ul>
              <li><strong>Quick text</strong> — the <strong>T</strong> button puts any text you type or paste on the screens in your Bible look, without saving it to the library. The phone remote has the same button.</li>
              <li><strong>Lower thirds in every language</strong> — the lower-third link brings its own fonts, so Hindi, Malayalam, Tamil and more also show on devices such as the Osee GoStream Duet.</li>
              <li><strong>Malayalam Bible</strong> — spelling corrected in 300 verses, and the transliteration matches. An installed Bible is corrected by itself.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.82",
    notes: (
      <>
            <ul>
              <li><strong>Stage messages fill the standby screen</strong> — when the screens are cleared, a stage message shows as a large yellow card across the whole stage screen, and a long message over the lyrics makes the top bar taller so it stays readable. See <Link href="/guides/all-settings/#stage-message">Stage Message</Link>.</li>
              <li><strong>A stage message brings the stage screen up</strong> — if the stage screen is off, sending a message opens it on standby, without turning on the audience screen.</li>
              <li><strong>Go Live with nothing selected</strong> — opens the screens on standby, ready for the first song. The <strong>Stage</strong> button turns the stage screen on and off by itself.</li>
              <li><strong>Smoother NDI cameras</strong> — NDI video stays smooth and in time on every screen, and you can preview a second camera in the <strong>Live</strong> tab while the first is on the screens. See <Link href="/guides/all-settings/#live-inputs">Live Inputs</Link>.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.81",
    notes: (
      <>
            <ul>
              <li><strong>Screens are remembered after a restart</strong> — Windows and macOS sometimes number the screens differently after a restart. StageFlo now knows each screen by its size, its name and its place in the display arrangement, so Audience and Stage come back on the screens you chose, with the names you gave them. See <Link href="/guides/all-settings/#set-up-screens">How to: Set Up Your Screens</Link>.</li>
              <li><strong>Swap screens</strong> — <strong>Settings → Outputs → Swap screens</strong> puts two outputs on each other&apos;s screens in one step, such as <strong>Audience ⇄ Stage</strong>.</li>
              <li><strong>Step-by-step guides from the app</strong> — <strong>Help → Step-by-step Guides…</strong> opens the <Link href="/guides/">guides</Link>, with a picture of every step.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.80",
    notes: (
      <>
            <ul>
              <li><strong>A different look on each output</strong> — the hall can show Malayalam and English while the livestream shows only the main language, low on a transparent background. Make looks from templates in <strong>Settings → Looks</strong> and choose one on each output&apos;s page. See <Link href="/guides/all-settings/#settings-display">Looks</Link>.</li>
              <li><strong>Sections in the plan</strong> — organise a plan like folders (Worship, Bible Readings, Message…), with a planned time, colour and note for each, a section clock on every screen, and order-of-service templates. See <Link href="/guides/all-settings/#plan-workflow">How to: Plan a Service</Link>.</li>
              <li><strong>Settings → Outputs</strong> — every output on one page: its screens, its look, what shows when cleared, NDI and adjustments. <strong>Add Screen…</strong> sets up a new screen in three questions, and changes wait for <strong>Apply</strong>. See <Link href="/guides/all-settings/#set-up-screens">How to: Set Up Your Screens</Link>.</li>
              <li><strong>Stage layouts</strong> — each stage screen can have its own layout, such as a band monitor with chords and a pulpit screen with the next slide. See <Link href="/guides/all-settings/#settings-stage">Stage Layouts</Link>.</li>
              <li><strong>One address for the team</strong> — one QR code opens a page with the stage link, the music director page and the phone remote, and the stage link can have its own PIN or none. See <Link href="/guides/all-settings/#settings-remote">Remote Control</Link>.</li>
              <li><strong>The plan list shows the last week</strong> and what&apos;s coming, with <strong>Show older plans</strong> for the rest.</li>
              <li><strong>Imported plans keep their own songs</strong> — a song or slide already on this computer is used only if it matches the plan; otherwise the plan&apos;s version is added beside yours, and the import message says so.</li>
              <li><strong>Clearer default text sizes</strong>, and tidier, easier-to-read Settings pages.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.79",
    notes: (
      <>
            <ul>
              <li><strong>Next item from the phone</strong> — the phone&apos;s Control tab shows <strong>Next: Genesis 3:4</strong> above the Live button; tap it to open the next plan item, ready to go live.</li>
              <li><strong>Timers from the phone</strong> — tap the Timer box at the top of the phone to start, pause or reset any timer.</li>
              <li><strong>Bookmarks on the phone</strong> — the Bible tab has Bookmarks beside Books and Recent.</li>
              <li><strong>A fuller verse card</strong> — a verse open in Books has Show and Word study, with + Plan, Copy and Bookmark underneath.</li>
              <li><strong>A tidier Bible tab</strong> — a compact search box (Enter to search, × to clear) with version sets under <strong>⋯</strong>, styled like the app&apos;s Sets menu.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.78",
    notes: (
      <>
            <ul>
              <li><strong>Word study</strong> — right-click a verse and choose <strong>Word study</strong> to see the Greek or Hebrew word behind each KJV word, what it means, and every verse that uses it. Show it on the screens, send it to the stage screen only for the preacher, or add it to the plan with its verse. See <Link href="/guides/all-settings/#word-study">Word Study</Link>.</li>
              <li><strong>Find a word</strong> — right-click any word in a verse and choose <strong>Find</strong> to list every verse with it, in every version shown.</li>
              <li><strong>Song numbers on stage</strong> — a song&apos;s VerseVIEW or CCLI number, such as <strong>#10001</strong>, shows on the stage screen, the stage link, the phone remote and the music director page.</li>
              <li><strong>Verse menu in the slide preview</strong> — right-click a Bible slide for Word study, Find, Copy, Bookmark and Add verse to plan.</li>
              <li><strong>Book names on the screen</strong> — with <strong>Book names in Malayalam</strong> (or Hindi or Telugu) on in Filters, the reference on screen uses that name, such as <strong>യോഹന്നാൻ 3:16</strong>.</li>
              <li>Opening the Bible tab no longer replaces the song or plan item in the slide preview.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.77",
    notes: (
      <>
            <ul>
              <li><strong>Better Bible search</strong> — Malayalam, Hindi and Telugu words, references with local or romanised book names (<strong>yohannan 3:16</strong>), exact phrases in quotes, and <strong>Did you mean</strong> for misspellings.</li>
              <li><strong>Reading straight through</strong> — at the end of a chapter, press → again to carry on into the next one.</li>
              <li><strong>Verse previews</strong> — rest the pointer on a verse number to read it in your other versions with its top cross references.</li>
              <li><strong>Books view on the phone</strong> — pick a book, chapter and verse on the phone and tap <strong>Show</strong>.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.76",
    notes: (
      <>
            <ul>
              <li><strong>More versions side by side</strong> — parallel versions show under each verse in the list, and in columns when the Bible panel is wide.</li>
              <li><strong>Version sets</strong> — save the versions you use together, such as <strong>Malayalam Service</strong>, and switch in one click, from the app or the phone.</li>
              <li><strong>Paste references</strong> and <strong>Bookmarks</strong> for quicker service prep.</li>
              <li><strong>Show or hide each line</strong> — Settings → Display has a <strong>Show</strong> switch for each language, the reference and the version name.</li>
              <li><strong>Songs from the phone</strong> — search online and add songs, or save one from pasted lyrics with <strong>+ New</strong>.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.73 – 2.1.75",
    notes: (
      <>
            <ul>
              <li><strong>Readability settings stay put</strong> — Dim and the text backing no longer reset when the background changes. Use <strong>Save for this background</strong> to give one background its own.</li>
              <li><strong>Better PowerPoint imports</strong> — charts and SmartArt come in as pictures, 4:3 slides sit in the middle, and shadows and gradients come across.</li>
              <li><strong>Plan files bring everything along</strong> — exported plans include their overlays, song media and Bible look.</li>
              <li><strong>Free up space</strong> — unused media files are removed after a week, or straight away with <strong>Clean Up</strong> in Settings → Backup.</li>
            </ul>
      </>
    ),
  },
  {
    version: "2.1.72",
    notes: (
      <>
            <ul>
              <li><strong>Drag a visualizer onto slides</strong> — drag a look from the Visualizer tab onto a slide, song, or Bible passage to use it as the background. It is saved with the song, passage, or plan item.</li>
              <li><strong>A stronger beat pulse, with an off switch</strong> — the visualizer pulse is about three times stronger. The <strong>Pulse</strong> switch next to Tap turns the flashes off without losing your BPM.</li>
              <li><strong>Better Tap</strong> — taps count when you press, three taps set the BPM, and <strong>T</strong> taps the beat from the keyboard.</li>
              <li><strong>Adjust pictures and videos</strong> — right-click a background and choose <strong>Adjust look…</strong> for brightness, saturation, and blur.</li>
              <li><strong>Song numbers on the phone remote</strong> — the remote finds a song by its CCLI or VerseVIEW number, just like the app.</li>
            </ul>
      </>
    ),
  },
];
