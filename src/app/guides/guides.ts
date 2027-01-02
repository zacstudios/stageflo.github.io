// Step-by-step guides. Each step's picture is taken from the real app by
// `npm run docs:guides` in the StageFlo repo, which also writes images.json (their sizes).
// Text marked **like this** is shown in bold.

export type GuideStep = {
  title: string;
  text: string;
  /** Picture name in public/guides/<slug>/, without .png. */
  image: string;
  alt: string;
  tip?: string;
  /** Clicks that differ by what the person uses; each opens on its own, under the text. */
  choices?: { title: string; links?: { label: string; href: string }[]; items: string[] }[];
};

export type Guide = {
  slug: string;
  group: GuideGroup;
  title: string;
  /** One line for the list of guides. */
  summary: string;
  /** Where in StageFlo this happens, shown above the title. */
  where: string;
  lede: string;
  before?: { title: string; items: string[] };
  steps: GuideStep[];
  footer?: string;
  /** The step picture shown on the guide's card in the list. */
  cover: string;
};

export const GUIDE_GROUPS = [
  "The sermon",
  "Screens and looks",
  "Plans and services",
  "The team on their phones",
  "Livestream",
  "Your library",
] as const;
export type GuideGroup = (typeof GUIDE_GROUPS)[number];

export const guides: Guide[] = [
  // ── The sermon ──
  {
    slug: "voice-to-verse",
    cover: "4-heard",
    group: "The sermon",
    title: "Let StageFlo find the verses",
    summary: "It listens to the sermon and lists the verses. You choose what goes on screen.",
    where: "StageFlo · Preview panel",
    lede: "StageFlo hears the preacher name, read or retell a verse and has it ready for you. The sound never leaves the computer, and nothing goes on the screens by itself.",
    before: {
      title: "Before you start",
      items: [
        "Add a Bible in the language of the sermon. Without one, StageFlo finds only the verses the preacher names, not the ones they quote. The guide **Add a Bible** shows how.",
      ],
    },
    steps: [
      {
        title: "Find Heard verses",
        text: "It’s in the preview panel, with the microphone in its top line. The last button there opens the **Listening settings**.",
        image: "1-microphone",
        alt: "The preview panel with the Heard verses microphone circled",
      },
      {
        title: "Choose the language, once",
        text: "Choose the language the preacher speaks: **Malayalam**, **Hindi**, **Telugu**, **Tamil**, **Kannada**, **Marathi** or **English**. Leave **Also listen for English** ticked if they mix in some English. Pick the microphone below. StageFlo remembers this.",
        image: "2-languages",
        alt: "The Listening settings with Malayalam chosen and English ticked, both circled",
        tip: "The first time, click **Download** under Heard verses, before the service. It’s about 140 MB for an Indian language and 660 MB for English. After that, listening works without the internet.",
      },
      {
        title: "Click the microphone",
        text: "Click it once to listen and again to stop. It fills up when there is sound. Leave it on through the sermon.",
        image: "3-start",
        alt: "The microphone in Heard verses circled",
      },
      {
        title: "Verses appear as they’re spoken",
        text: "The newest is the large card. Older ones take one line each: click one to open the whole verse. The whole service is kept. **Named** means the preacher said the reference; **Quoted** means they read the words.",
        image: "4-heard",
        alt: "Heard verses showing John 3:16 after hearing it named",
        tip: "When the preacher says only “verse 22”, StageFlo offers it from the chapter being preached. A line such as **Following Psalms 22** shows which one. If it’s the wrong chapter, press the **X** beside it.",
      },
      {
        title: "Click Send live",
        text: "**Send live** puts the verse on the screens. **Preview** lets you look at it first; on an older verse it shows when you point at it.",
        image: "5-send-live",
        alt: "A heard verse with the Send live button circled",
      },
      {
        title: "The verse is on the screens",
        text: "It uses your usual Bible look. Press **→** for the next verse.",
        tip: "When StageFlo hears two verses in a row, the one after them waits just under the newest verse, marked **Next**. It lights up when the preacher starts reading it. Click its **Send live** to show it.",
        image: "6-on-screen",
        alt: "StageFlo with John 3:16 live on the screens",
      },
      {
        title: "Guesses are marked Maybe",
        text: "When the preacher tells a Bible story or says a well-known verse in their own words, StageFlo suggests where it’s from, marked with a yellow **Maybe**. This works in English and Malayalam; in the other languages it needs cloud AI. Some will be wrong, so read it before you send it. The phone remote has the same list.",
        image: "7-maybe",
        alt: "Heard verses with John 3:16 and a David and Goliath suggestion marked Maybe",
      },
    ],
    footer: "After the service, click Service summary above the heard verses for a page with the songs and Bible verses that were on the screens, to correct, copy or save as a PDF.",
  },
  {
    slug: "ai-key",
    cover: "3-paste",
    group: "The sermon",
    title: "Get a key for cloud AI",
    summary: "Optional. Your own key from Claude, ChatGPT or Gemini helps StageFlo find more verses.",
    where: "StageFlo · Settings → AI & Listening",
    lede: "StageFlo finds verses without this. With a key, an AI also reads the words of the sermon to find verses said in the preacher’s own words, and can write the main points for the service summary. A key is like a password that lets StageFlo use your account there.",
    before: {
      title: "Good to know first",
      items: [
        "**It costs a little.** You pay the company, not StageFlo. In our test with Claude, an hour of sermon cost about 8 US cents. Yours can differ.",
        "**Most chat plans don’t cover it.** Paying for ChatGPT or Claude chat is usually separate from paying for a key.",
        "**The words of the sermon are sent, never the sound.** A prayer in the middle of the sermon or a long announcement can go too, so ask your church leaders if you’re not sure.",
        "You need an account with the company and a payment card. Do it before Sunday.",
      ],
    },
    steps: [
      {
        title: "Choose the company",
        text: "Open **Settings → AI & Listening** and find **Cloud AI during the sermon**. Choose Claude, ChatGPT or Gemini. If you already have an account with one, use that one.",
        image: "1-company",
        alt: "The cloud AI settings with the list of AI companies circled",
      },
      {
        title: "Click Get a key",
        text: "The company’s key page opens in your browser. Sign in, add some credit, make a key and copy it. The clicks for each company are under the picture.",
        image: "2-get-key",
        alt: "The cloud AI settings with the Get a key link circled",
        choices: [
          {
            title: "Claude",
            links: [{ label: "Open Claude’s key page", href: "https://platform.claude.com/keys/api-keys" }],
            items: [
              "Sign in, or create an account.",
              "Open **Billing** and click **Buy credits**.",
              "Go back to **API keys** and click **Create key**. If it first offers other ways to connect, click **Somewhere else**.",
              "Call it StageFlo. For **Linked account** choose yourself. For **Scope** choose one workspace, not Organization: StageFlo can’t use an Organization key.",
              "**Expires** decides when the key stops. Choose **Never**, or put the date in your calendar so it doesn’t stop on a Sunday.",
              "Copy the key now. It’s shown only once.",
            ],
          },
          {
            title: "ChatGPT (OpenAI)",
            links: [{ label: "Open OpenAI’s key page", href: "https://platform.openai.com/api-keys" }],
            items: [
              "Sign in, or create an account. It may ask to check your phone number.",
              "Open **Billing**, add your payment details and buy credit. The smallest amount is $5.",
              "**Auto-reload** starts switched on and buys more credit by itself. Turn it off if you don’t want that.",
              "Go back to **API keys**, make a new secret key and call it StageFlo.",
              "Copy the key now. It’s shown only once.",
            ],
          },
          {
            title: "Gemini (Google)",
            links: [{ label: "Open Google’s key page", href: "https://aistudio.google.com/api-keys" }],
            items: [
              "Sign in with a Google account. You must be 18 or older.",
              "Click **Set up billing** and add credit, usually $5 or more.",
              "**Don’t use the free version for a sermon.** Google may use what is sent to improve its products, and people may read it. In the UK, the EEA and Switzerland, Google’s terms ask for the paid version.",
              "Click **Create API key** and copy it.",
            ],
          },
        ],
      },
      {
        title: "Paste it and click Save and turn on",
        text: "Go back to StageFlo and paste the key. StageFlo checks it with the company before saving it.",
        image: "3-paste",
        alt: "The key pasted, with the Save and turn on button circled",
        tip: "Never send the key by email or chat: anyone who has it can spend your credit. If that happens, delete it on the company’s page and make a new one.",
      },
      {
        title: "It’s on",
        text: "**Key saved on this computer** shows it worked, and the switch is on. During the sermon StageFlo lists what it finds, marked **Maybe**. Nothing goes on the screens by itself.",
        image: "4-on",
        alt: "The cloud AI settings with the key saved and the switch circled",
        tip: "The cloud button beside the heard verses is the same switch. The key stays on this computer, so add it again on a second one.",
      },
      {
        title: "Keep an eye on the cost",
        text: "StageFlo shows about how much it has used today and this month. **Add credit** opens the company’s billing page, with what is left.",
        image: "5-credit",
        alt: "The cloud AI settings with the Add credit button circled",
      },
    ],
    footer: "If StageFlo says the key was not accepted, copy it again, or make a new one. If there is no credit left, add some, then press **Try again**. Finding verses without cloud AI carries on either way. The companies change their pages now and then, so a button may have a slightly different name. Checked in December 2026.",
  },
  {
    slug: "service-summary",
    cover: "2-correct",
    group: "The sermon",
    title: "Make a summary after the service",
    summary: "The songs and Bible verses that were on the screens, ready to copy or save as a PDF.",
    where: "StageFlo · Preview panel",
    lede: "StageFlo writes down which songs and verses were on the screens, and when. After the service you have a page to send to the team or put in the newsletter.",
    steps: [
      {
        title: "Click Service summary",
        text: "It’s in the preview panel, above the heard verses. You don’t have to turn anything on during the service.",
        image: "1-open",
        alt: "The Heard verses panel with the Service summary button circled",
      },
      {
        title: "Read it and correct it",
        text: "Click in the text and change what you like. It saves as you type.",
        image: "2-correct",
        alt: "The After the service window with the text of the summary circled",
        tip: "If StageFlo was listening, it may also have heard verses that were not on the screens. **Add them** puts those in too. Some can be wrong, so check them.",
      },
      {
        title: "Add the main points, if you like",
        text: "With a cloud AI key, **Add main points** writes a short summary of the message and its main points. This sends the words of the sermon to the AI company and costs a few cents. Read it before you share it: the AI can get things wrong.",
        image: "3-main-points",
        alt: "The After the service window with the Add main points button circled",
        tip: "StageFlo must have been listening to the sermon for this. The guide **Get a key for cloud AI** shows how to set up the key.",
      },
      {
        title: "Copy it or save it",
        text: "**Copy** is for a message or an email. **Save…** makes a PDF.",
        image: "4-save",
        alt: "The finished summary with the Save button circled",
      },
    ],
    footer: "Earlier services are in the list at the top of the same window. They stay on this computer for three months. Change that under Keep service summaries in Settings → AI & Listening.",
  },
  // ── Screens and looks ──
  {
    slug: "set-up-screens",
    cover: "2-choose",
    group: "Screens and looks",
    title: "Set up your screens",
    summary: "Choose what each screen shows, once for your room.",
    where: "StageFlo · Settings → Screens",
    lede: "Tell StageFlo which screen is the projector and which is the stage monitor. You do this once; StageFlo remembers it, and finds the screens again when they're plugged back in.",
    before: {
      title: "Before you start",
      items: [
        "Connect the projector and monitors, and set them up in your computer's display settings as **separate displays**, not mirrored.",
        "Open **Settings → Screens**.",
      ],
    },
    steps: [
      {
        title: "Find out which screen is which",
        text: "Click **Show Numbers on Screens**. Every screen shows its number in large type. Click it again to hide the numbers.",
        image: "1-numbers",
        alt: "The Screens page with Show Numbers on Screens circled",
      },
      {
        title: "Choose what each screen shows",
        text: "Each screen has one line. In its list, pick **Audience** for the projector, **Stage** for the stage monitor, or **Lower Third**, **Center Stage** or **Nothing**.",
        image: "2-choose",
        alt: "A screen's line with its list set to Stage circled",
        tip: "With two Audience screens, choose below whether they show the **Same picture** or **One wide picture**.",
      },
      {
        title: "Press Apply",
        text: "**Apply** shows after a change. The screens change when you press it. **Undo All** beside it puts everything back.",
        image: "3-apply",
        alt: "Changes not applied, with the Apply button circled",
      },
      {
        title: "Fit the picture, if you need to",
        text: "Point at a screen and click **More** for its name, picture size, tint, corners and a test pattern.",
        image: "4-more",
        alt: "A screen's More panel with its preview and picture size",
      },
    ],
    footer: "To swap two screens later, change their two lists and press Apply.",
  },
  {
    slug: "livestream-look",
    cover: "2-templates",
    group: "Screens and looks",
    title: "Give the livestream its own look",
    summary: "Show only the main language, low on a transparent background, on the stream.",
    where: "StageFlo · Settings → Looks and Screens",
    lede: "The hall can keep both languages in the middle of the screen while the livestream shows one line low down, over the camera. A look changes how one output shows the slides; the slides themselves stay the same everywhere.",
    steps: [
      {
        title: "Click + New look",
        text: "In **Settings → Looks**, click **+ New look**, under **Extra looks**.",
        image: "1-new-look",
        alt: "The Looks page with the + New look button circled",
      },
      {
        title: "Pick the Livestream template",
        text: "Each template shows the slide on the screens in that look. **Livestream** puts the main language low on the screen over a transparent background, for keying over a camera.",
        image: "2-templates",
        alt: "The New look templates with Livestream circled",
      },
      {
        title: "Change it as you like",
        text: "The new look opens and lists only what is different from Standard. **Also change** adds something more, such as a bigger size or a different font.",
        image: "3-the-look",
        alt: "The Livestream look open in Settings → Looks",
      },
      {
        title: "Open the Audience NDI settings",
        text: "In **Settings → Screens**, click **Open…** beside **Streaming**, then **NDI settings** beside Audience.",
        image: "4-ndi-settings",
        alt: "Streaming with the Audience NDI settings circled",
      },
      {
        title: "Choose Livestream under Look on NDI",
        text: "The NDI stream now uses the Livestream look while the hall keeps Standard. Turn on the Audience switch to start streaming.",
        image: "5-look-on-ndi",
        alt: "Look on NDI set to Livestream",
        tip: "To use a look on a screen instead, choose it in the second list on that screen's line.",
      },
    ],
  },
  {
    slug: "stage-layout",
    cover: "3-chords",
    group: "Screens and looks",
    title: "Give the band its own stage screen",
    summary: "A stage layout with chords for the band, and another for the pulpit.",
    where: "StageFlo · Settings → Looks → Stage",
    lede: "Each stage screen can have its own layout: chords and the key for the band, the next slide for the preacher. Make the layout once, then choose it for a screen.",
    steps: [
      {
        title: "Click + New layout",
        text: "In **Settings → Looks → Stage**, click **+ New layout**, under **Extra layouts**. It starts as a copy of the Stage layout.",
        image: "1-new-layout",
        alt: "The Stage tab with + New layout circled",
      },
      {
        title: "Name it",
        text: "Type a name such as **Band monitor** and press Enter. Choose a **Template** below: Classic, Focus or Compact.",
        image: "2-name",
        alt: "The new stage layout named Band monitor",
      },
      {
        title: "Turn on what the band needs",
        text: "Switch on **Show Chords**, and check **Show Song Key & Tempo** and **Show BPM Pulse**. Turn off what they don't need.",
        image: "3-chords",
        alt: "The stage layout settings with Show Chords circled",
      },
      {
        title: "Use it on the stage screen",
        text: "In **Settings → Screens**, choose **Band monitor** in the second list on the stage screen's line, then press **Apply**.",
        image: "4-choose",
        alt: "The stage screen's layout set to Band monitor",
        tip: "With two stage screens on **Same picture**, each can have its own layout.",
      },
    ],
  },
  {
    slug: "standby",
    cover: "3-check-cleared",
    group: "Screens and looks",
    title: "Choose what shows when the screen is cleared",
    summary: "A colour, pictures that take turns, or a moving visualizer between items.",
    where: "StageFlo · Settings → Screens",
    lede: "When you clear the screen between songs, the Audience screens show the standby background. Pick something calm that fits your service.",
    steps: [
      {
        title: "Choose a Standby Background",
        text: "In **Settings → Screens**, click **Change…** beside **When the screen is cleared**. Pick **None**, **Color**, **Pictures & Videos** or **Visualizer**.",
        image: "1-standby-background",
        alt: "Standby Background with Visualizer circled",
      },
      {
        title: "Pick its look",
        text: "For a visualizer, choose a style and its colours. For pictures and videos, tick the ones to use: several take turns.",
        image: "2-visualizer",
        alt: "The visualizer styles and colours",
      },
      {
        title: "Check it with Cleared",
        text: "Point at the Audience screen, click **More**, then **Cleared** on the preview to see what it shows when cleared.",
        image: "3-check-cleared",
        alt: "The output preview set to Cleared, showing the standby visualizer",
        tip: "A look with a colour or transparent background, such as Livestream, can keep its own background instead.",
      },
    ],
  },

  // ── Plans and services ──
  {
    slug: "sections",
    cover: "2-section-menu",
    group: "Plans and services",
    title: "Organise a plan into sections",
    summary: "Worship, Message, Offering: give each part of the service a time and a note.",
    where: "StageFlo · Plan tab",
    lede: "Sections turn a plan into the order of service. Each one can have a planned time, a colour and a note for the team, and every screen shows which section the service is in.",
    steps: [
      {
        title: "Add a section",
        text: "Open the **+ Section** list in the plan toolbar and pick a name, such as **Message**, or **Other name…** for your own.",
        image: "1-add-section",
        alt: "The plan toolbar with + Section circled",
      },
      {
        title: "Right-click it for its settings",
        text: "Right-click the section for a colour, **Rename…**, **Duplicate**, **Add note…**, **Count down the planned time** and **Planned time…**.",
        image: "2-section-menu",
        alt: "The section menu with Planned time circled",
      },
      {
        title: "Give it a planned time",
        text: "Type the minutes, such as **35**, and click **Set Time**. While the service is in it, its clock shows on the stage screen, the stage link and the phone remote.",
        image: "3-planned-time",
        alt: "The Planned time window with Set Time circled",
        tip: "Use **Add note…** for a line the team sees under the section's name, such as *Pastor John, 35 minutes*.",
      },
      {
        title: "Click the section, then Add to Plan",
        text: "With the section selected, open a song, verse or slide and click **Add to Plan**: it goes at the end of that section. You can also drag it from the library onto the section.",
        image: "4-add-to-plan",
        alt: "The Message section and Add to Plan both circled",
      },
      {
        title: "It lands in the section",
        text: "The song sits under **Message**. Drag items to move them; Cmd-click (Ctrl-click on Windows) or Shift-click to move several at once.",
        image: "5-result",
        alt: "The Message section with its time, note and new song",
      },
    ],
  },
  {
    slug: "sunday-template",
    cover: "5-start-with",
    group: "Plans and services",
    title: "Save your Sunday service as a template",
    summary: "Start each week with the sections, timers and weekly slides already in place.",
    where: "StageFlo · Plan tab",
    lede: "Set up one plan the way every Sunday starts, save it once, then start each new week from it with the sections, timers and weekly slides already in place.",
    before: {
      title: "Before you start, open the plan you want to copy",
      items: [
        "**Sections** in order (Welcome, Worship, Announcements, Message, Offering…)",
        "**Timers**: right-click a section → **Planned time…**, and **Count down the planned time** for ones like Message",
        "**Weekly items** in their sections: countdown slide, welcome slide, announcements, offering video",
        "**Remove this week's songs and readings**, so they don't come back every week",
      ],
    },
    steps: [
      {
        title: "Click the Templates button",
        text: "It is the **last button** at the right end of the plan toolbar, after **+ Section**, the close-all arrows and the crosshair.",
        image: "1-templates-button",
        alt: "The plan toolbar with the Templates button circled",
      },
      {
        title: "Choose “Save sections and items as a template…”",
        text: "The second choice keeps the items too. The first one only keeps the section names and their timers.",
        image: "2-menu",
        alt: "The Templates menu with Save sections and items as a template circled",
      },
      {
        title: "Give it a name and click Save Template",
        text: "The box lists what will be kept, such as the sections and **3 items**. Type a name like **Our Sunday Service**.",
        image: "3-name",
        alt: "The Save as template window with Save Template circled",
        tip: "Use a name other than “Sunday Service”: that one is built in, so the same name would show twice.",
      },
      {
        title: "Each week, click New Plan (+)",
        text: "The **+** button next to the plan name starts a new plan.",
        image: "4-new-plan",
        alt: "The plan toolbar with the New Plan button circled",
      },
      {
        title: "Pick your template under “Start with” and click Create",
        text: "Type the title and date, then set **Start with** to your template. Below it you'll see its sections and how many items come with it.",
        image: "5-start-with",
        alt: "The New Service Plan window with Start with and Create circled",
      },
      {
        title: "The new plan opens ready to fill",
        text: "Sections, planned times, count-downs and weekly items are all in place. Add this week's songs into Worship and the readings, and you're set.",
        image: "6-result",
        alt: "The new plan with its sections and weekly items",
      },
    ],
    footer: "To change the template later, edit a plan and save it again with the same name; it replaces the old one. Rename or delete templates from the same Templates button.",
  },
  {
    slug: "run-service",
    cover: "5-section-timer",
    group: "Plans and services",
    title: "Run the service from the plan",
    summary: "Go live, move through the plan with →, and keep each section on time.",
    where: "StageFlo · Plan tab and preview",
    lede: "Once the plan is ready, you can run the whole service with the arrow keys or a presenter clicker, and see where you are against the clock.",
    steps: [
      {
        title: "Double-click the first item",
        text: "Double-click an item to open it and put it on the screens in one step. A single click only opens it in the preview.",
        image: "1-double-click",
        alt: "The first song in the plan circled",
      },
      {
        title: "It's live",
        text: "The item turns green in the plan and the preview shows what's on the screens. Press **→** or **Space** for the next slide.",
        image: "2-live",
        alt: "StageFlo with the first song live",
      },
      {
        title: "→ again moves on to the next item",
        text: "On an item's last slide, → shows **End · → again for …** above the slides. Press → again to open the next item, into the next section when that's where it is.",
        image: "3-next-item",
        alt: "The End, → again for Amazing Grace message circled",
      },
      {
        title: "Turn on Focus",
        text: "The crosshair keeps only the section the service is in open, and follows the service as it moves on.",
        image: "4-focus",
        alt: "The plan toolbar with the Focus crosshair circled",
      },
      {
        title: "Keep the section on time",
        text: "The section's time and what's next are always in sight beside **Timers**. Click **Timers** for pause, restart and **−1 / +1** minute. **Show on** chooses Stage, Audience or both.",
        image: "5-section-timer",
        alt: "The section timer in the Timers panel circled",
      },
      {
        title: "The stage sees it too",
        text: "The stage screen and the stage link show the section, such as **WORSHIP · 1 of 2 · Next: Bible Reading**, with its clock.",
        image: "6-stage-link",
        alt: "The stage link showing the live song and the Worship section",
      },
    ],
  },
  {
    slug: "share-plan",
    cover: "2-import",
    group: "Plans and services",
    title: "Move a plan to another computer",
    summary: "Prepare at home, run it at church: everything the plan uses comes along.",
    where: "StageFlo · Plan tab",
    lede: "A plan file (.sfplan) carries the songs, slides, pictures, videos, overlays and Bible look it uses, so it opens the same on the church computer.",
    steps: [
      {
        title: "Click Export",
        text: "With the plan open, click **Export** in the plan toolbar and save the file, for example to a USB stick or a shared folder.",
        image: "1-export",
        alt: "The plan toolbar with Export circled",
      },
      {
        title: "On the other computer, click Import",
        text: "Click **Import** in the plan toolbar and choose the .sfplan file. If a plan with that name and date is already there, StageFlo asks whether to replace it or keep both.",
        image: "2-import",
        alt: "The plan toolbar with Import circled",
      },
      {
        title: "Read the message",
        text: "The message under the toolbar says what needed care. A song already there with different lyrics is added as a new version, so the screens show what you planned and the old copy is left alone.",
        image: "3-message",
        alt: "Plan imported, with a new version of Amazing Grace added",
        tip: "A verse whose Bible version isn't installed uses one that is, and the message says which.",
      },
    ],
  },

  {
    slug: "slide-editor",
    cover: "4-type",
    group: "Plans and services",
    title: "Make your own slide",
    summary: "A welcome slide, a notice or sermon points, saved for any service.",
    where: "StageFlo · Slides tab",
    lede: "Custom slides hold anything that isn’t a song or a verse. Make one once and use it in any plan.",
    steps: [
      {
        title: "Click + in the Slides tab",
        text: "Open the **Slides** tab in the library, then click **+**.",
        image: "1-new-slide",
        alt: "The Slides tab with the new slide button circled",
      },
      {
        title: "Give it a name",
        text: "Type a name you’ll recognise later, such as **Welcome**.",
        image: "2-name",
        alt: "The slide name box circled",
      },
      {
        title: "Add some text",
        text: "Click **Text** in the bar under the slide. The same bar adds timers, shapes, pictures, videos and web pages.",
        image: "3-add-text",
        alt: "The add bar with Text circled",
      },
      {
        title: "Type your words",
        text: "Double-click the text to change it, and drag it where you want it. Size, colour and effects are on the right.",
        image: "4-type",
        alt: "The slide editor with a Welcome text on the slide",
      },
      {
        title: "Click Save Slide",
        text: "Your slide is kept in the **Slides** tab. **Undo** is beside it if something goes wrong.",
        image: "5-save",
        alt: "The Save Slide button circled",
      },
      {
        title: "Add it to your plan",
        text: "Click **Add to Plan…** and choose the plan. Drag it to the right place in the running order afterwards.",
        image: "6-add-to-plan",
        alt: "The Add to Plan button circled",
      },
    ],
  },
  {
    slug: "quick-text",
    cover: "2-type",
    group: "Plans and services",
    title: "Put any words on the screens",
    summary: "A word to explain, a prayer point, a car that’s in the way: type it and show it.",
    where: "StageFlo · Preview panel",
    lede: "For words that are not in the plan. Type them, show them, and go straight back to the song.",
    steps: [
      {
        title: "Click the T button",
        text: "It’s at the top of the preview panel.",
        image: "1-button",
        alt: "The preview panel with the T button circled",
      },
      {
        title: "Type or paste your words",
        text: "They use the same look as your Bible verses, in any language.",
        image: "2-type",
        alt: "The Quick Text box with typed words circled",
      },
      {
        title: "Click Show",
        text: "The words go on the screens at once. To look first, click **Preview** instead: the screens stay as they are.",
        image: "3-show",
        alt: "The Quick Text box with the Show button circled",
        tip: "**Ctrl+Enter**, or **⌘+Enter** on a Mac, does the same as **Show**.",
      },
      {
        title: "Your words are live",
        text: "They take the place of the song or verse that was up.",
        image: "4-live",
        alt: "StageFlo with the typed words live on the screens",
      },
      {
        title: "Go back to where you were",
        text: "Click the **T** again, then **Back to** and the name of the song.",
        image: "5-back",
        alt: "The Quick Text box with the Back to Amazing Grace button circled",
      },
    ],
    footer: "Quick text isn’t saved. For words you use every week, make a slide instead. The phone remote has quick text too.",
  },
  {
    slug: "powerpoint",
    cover: "3-follow",
    group: "Plans and services",
    title: "Use a PowerPoint in the service",
    summary: "Bring in the slides once. When somebody changes the file, StageFlo follows.",
    where: "StageFlo · Slides tab",
    lede: "Announcements or sermon slides made in PowerPoint become slides in StageFlo, in the same plan as your songs and verses.",
    steps: [
      {
        title: "Import the file",
        text: "In the **Slides** tab, click the grey page button and choose the PowerPoint. The words stay as text, so you can still change them.",
        image: "1-import",
        alt: "The Slides tab with the button for importing editable text circled",
        tip: "The purple screen button beside it keeps every slide exactly as designed, as pictures, and also takes PDF files. It needs the free LibreOffice on the computer. On Windows, PowerPoint is enough for PowerPoint files.",
      },
      {
        title: "Click the link button on the deck",
        text: "Point at the imported deck and its buttons appear. You can skip this and the next step if the file won’t change.",
        image: "2-link",
        alt: "An imported deck with its link button circled",
      },
      {
        title: "Tick Keep up to date with its file",
        text: "When the file is saved again, the new slides come in by themselves, also in your plans. This works with a file in OneDrive that somebody else changes, once OneDrive has brought it to this computer.",
        image: "3-follow",
        alt: "The deck’s file box with Keep up to date with its file ticked",
        tip: "A new version never comes in while the slides are on the screens. It waits until they are off. If you changed the slides in StageFlo, they stay until you click **Update now**.",
      },
      {
        title: "Add the deck to the plan",
        text: "Open your plan, point at the deck and click the book button.",
        image: "4-add",
        alt: "An imported deck with its Add entire deck to service plan button circled",
      },
      {
        title: "It’s in the plan",
        text: "The whole deck is one item. In the service, go through its slides like the verses of a song.",
        image: "5-in-the-plan",
        alt: "StageFlo with the Announcements deck open from the plan",
      },
    ],
    footer: "Slides hidden in PowerPoint are left out. Charts and SmartArt come in as pictures, which needs PowerPoint or LibreOffice on the computer.",
  },
  {
    slug: "connect-claude",
    cover: "4-allow",
    group: "Plans and services",
    title: "Let Claude build the plan",
    summary: "Optional. Connect the Claude app, then ask for a plan in your own words.",
    where: "StageFlo · Settings → AI & Listening",
    lede: "Tell Claude what Sunday looks like, and it finds the songs and verses in your library and puts them in a plan. You see every change and can undo it, and it asks before it touches the screens.",
    before: {
      title: "Before you start",
      items: [
        "Install the **Claude** desktop app on the same computer as StageFlo, and sign in. A browser or phone won’t do.",
        "What Claude looks up in your library, such as the words of a song, is sent to Anthropic, the company that makes Claude.",
        "This is not the cloud AI key. You don’t need a key here.",
      ],
    },
    steps: [
      {
        title: "Click Connect the Claude app",
        text: "It’s in **Settings → AI & Listening**, under **Claude**. Claude opens and asks to install StageFlo: choose **Install**.",
        image: "1-connect",
        alt: "The Claude settings with the Connect the Claude app button circled",
        tip: "Claude opens by itself on Mac and, from StageFlo 2.4.2, on Windows. If it doesn’t on a Mac, double-click **StageFlo for Claude** in your Downloads folder. If it doesn’t on Windows, open the Claude app, go to **Settings → Extensions → Advanced settings**, click **Install Extension**, and choose **StageFlo for Claude** in Downloads. That file holds the key to your StageFlo, so don’t share it.",
      },
      {
        title: "Ask for a plan",
        text: "Keep StageFlo open and write to Claude as you would to a friend: *“Make a plan for Sunday 3 January. Start with Amazing Grace, then read Psalm 23:1-4.”* The plan appears in StageFlo.",
        image: "2-plan",
        alt: "A plan in StageFlo with a song and a Bible reading, made by Claude",
        tip: "Claude can only use songs that are in your library. It can also answer questions, such as *“What is in Sunday’s plan?”* or *“Which of our songs are about hope?”*",
      },
      {
        title: "Undo it if it isn’t right",
        text: "A note in the corner says what changed. **Undo** takes back the whole piece of work.",
        image: "3-undo",
        alt: "The note about Claude’s plan changes with the Undo button circled",
      },
      {
        title: "Nothing goes live without you",
        text: "If you ask Claude to show something, StageFlo asks you first. Click **Allow** or **No**.",
        image: "4-allow",
        alt: "StageFlo asking whether Claude may show John 3:16, with Allow circled",
        tip: "**Stop asking today** lets Claude change the screens without asking until StageFlo closes. Leave it alone if you’re not sure.",
      },
      {
        title: "Change your mind any time",
        text: "In the same settings you see the plan changes Claude made, each with its own **Undo**. **Let AI control the screens** is off unless you turn it on. **Disconnect** ends the connection.",
        image: "5-settings",
        alt: "The Claude settings with the switch for controlling the screens circled",
      },
    ],
    footer: "Claude can read your songs, verses, plans and media list, and change plans, slides on the screens, timers and the stage message. It can’t change or delete your songs.",
  },
  {
    slug: "hotkeys",
    cover: "3-press",
    group: "Plans and services",
    title: "Choose your own keys",
    summary: "Set the keys for next, black, clear and more, to suit your keyboard or clicker.",
    where: "StageFlo · Settings → Advanced",
    lede: "StageFlo comes with keys for everything you do live. Change any of them, or add a second key for the same thing.",
    steps: [
      {
        title: "Open Settings → Advanced",
        text: "Click **Keyboard shortcuts**. Every action is listed with its keys. The switch at the top turns all of them off.",
        image: "1-open",
        alt: "Settings, Advanced, with Keyboard shortcuts circled",
      },
      {
        title: "Click + beside an action",
        text: "Here it’s **Close Outputs**, which has no key to begin with.",
        image: "2-add",
        alt: "The Close Outputs row with the add button circled",
      },
      {
        title: "Press the keys you want",
        text: "One key or a combination, such as **Shift+X**. With a clicker, press its button.",
        image: "3-press",
        alt: "The Close Outputs row waiting for a key, circled",
      },
      {
        title: "It’s saved straight away",
        text: "Click the **×** on a key to remove it. If a key is already used, StageFlo tells you where. **Reset** at the top brings back the original keys.",
        image: "4-saved",
        alt: "The new Shift+X key circled",
      },
    ],
  },
  // ── The team ──
  {
    slug: "team-phones",
    cover: "3-phone-home",
    group: "The team on their phones",
    title: "Connect the team's phones",
    summary: "One QR code for the stage link, the music director and the phone remote.",
    where: "StageFlo · Settings → Phones",
    lede: "Singers can read the words on their phones, the band leader can set keys, and the operator can run slides from a phone. They all start from one address.",
    before: {
      title: "Before you start",
      items: [
        "Phones on the **same Wi-Fi** as the computer use **Church Wi-Fi**.",
        "For phones anywhere, turn on **Internet** for a link such as mac1.stageflo.app.",
      ],
    },
    steps: [
      {
        title: "Show the team Scan to join",
        text: "In **Settings → Phones**, choose **Wi-Fi** or **Internet** under the code. Each person scans it with their phone camera. **Copy link** beside each page copies its address.",
        image: "1-scan-to-join",
        alt: "Settings → Phones with the Scan to join code circled",
      },
      {
        title: "Give the PIN to the right people",
        text: "One PIN opens every page; click **Change** for one of your own. Turn off **Same PIN for every page** to keep the phone remote for your operators. Over the internet every page always asks for its PIN. The switch beside a page’s name turns that page off, and **PIN on Wi-Fi too** asks for the PIN on the church network as well.",
        image: "2-stage-link-pin",
        alt: "The phone pages with the PIN circled",
      },
      {
        title: "Each person picks their page",
        text: "The address opens a page with **Stage link** for singers and band, **Music director** and **Phone remote**. Add it to the phone's home screen to open it like an app.",
        image: "3-phone-home",
        alt: "The phone page with the three links",
      },
      {
        title: "The stage link follows the screens",
        text: "Singers see the live words, with chords if they're on, and the next slide. It follows the screens, not what the operator has open.",
        image: "4-stage-link",
        alt: "The stage link on a phone showing Amazing Grace",
      },
    ],
  },
  {
    slug: "music-director",
    cover: "3-chart",
    group: "The team on their phones",
    title: "Set up the music director's phone",
    summary: "The band leader changes key and BPM, live or ahead of time.",
    where: "StageFlo · Settings → Phones",
    lede: "The music director page shows the live song as a chart with chords, and lets the band leader set the key and BPM, live or for songs later in the plan. It can't change slides or the plan.",
    steps: [
      {
        title: "Turn on the Music director page",
        text: "In **Settings → Phones**, turn on the switch beside **Music director**. The PIN is shown above, or in the same row if each page has its own.",
        image: "1-pin",
        alt: "The Music director switch circled",
      },
      {
        title: "Open the page and enter the PIN",
        text: "The band leader scans **Scan to join**, picks **Music director**, and types the PIN.",
        image: "2-enter-pin",
        alt: "The music director page asking for its PIN",
      },
      {
        title: "Play from the chart",
        text: "The live song shows with its chords. The bar at the bottom changes the key and BPM, and **Tap** sets the tempo. The **Plan** tab sets them for later songs.",
        image: "3-chart",
        alt: "The music director page showing Amazing Grace with chords",
      },
    ],
  },

  // ── Livestream ──
  {
    slug: "lower-third",
    cover: "1-style",
    group: "Livestream",
    title: "Put the words on your livestream with OBS",
    summary: "Add the lower third to OBS once; it follows every service.",
    where: "StageFlo · Settings → Screens → Streaming",
    lede: "The lower third puts the lyrics and verses along the bottom of your stream. OBS shows it as a browser source, over your camera.",
    steps: [
      {
        title: "Choose a style",
        text: "In **Settings → Screens**, click **Open…** beside **Streaming** and pick the **Style** that's live, such as Glass. **Edit style…** opens it in Looks.",
        image: "1-style",
        alt: "The Lower Third style selection",
      },
      {
        title: "Copy the lower third link",
        text: "Under **Lower third links**, click **Copy link**. In OBS, add a **Browser** source and paste it. It follows the style you choose, so you only do this once.",
        image: "2-static-link",
        alt: "The lower third link circled",
      },
      {
        title: "Set the background for keying",
        text: "In **Settings → Looks → Lower Third**, **Background for keying** is **Transparent** for OBS, or a solid colour for a switcher that keys a colour.",
        image: "3-keying",
        alt: "Background for keying circled",
      },
    ],
  },
  {
    slug: "timers",
    cover: "4-stage-message",
    group: "Livestream",
    title: "Keep time, and send a note to the stage",
    summary: "Countdowns for the preacher, and quiet messages only the stage sees.",
    where: "StageFlo · Preview panel",
    lede: "Timers show on the stage screen so the preacher and band can see the time. A stage message is a short note to the stage the congregation never sees.",
    steps: [
      {
        title: "Click + under Timers",
        text: "In the preview panel on the right, click **+** next to **Timers**. The main timer and what’s up next stay in sight there.",
        image: "1-add-timer",
        alt: "The Timers panel with the add button circled",
      },
      {
        title: "Choose the kind of timer",
        text: "**Countdown** (a set length), **Countdown to Time** (until a time of day, such as 10:30), **Elapsed Time** or **Clock**.",
        image: "2-kind",
        alt: "The timer kinds with Countdown circled",
      },
      {
        title: "Set it and start it",
        text: "Open the timer to set its name and time. A plain number, such as **30**, means minutes. **▶** starts it, **−1 / +1** change it by a minute, and **Show on** picks Stage, Audience or both.",
        image: "3-timer",
        alt: "A countdown timer with its controls",
        tip: "A section with a planned time has its own timer while the service is in it. See Run the service from the plan.",
      },
      {
        title: "Send a note to the stage",
        text: "Click the speech bubble at the top of the preview panel, type the note and click **Send To Stage**. **Popup** shows it as a large banner that's hard to miss.",
        image: "4-stage-message",
        alt: "The stage message box with Send To Stage circled",
      },
    ],
  },

  // ── Library ──
  {
    slug: "add-bible",
    cover: "2-download",
    group: "Your library",
    title: "Add a Bible",
    summary: "Download one in StageFlo, or bring in a free Bible file from the internet.",
    where: "StageFlo · Settings → Songs & Bible",
    lede: "You need at least one Bible before you can show verses. Add a second one to show two languages together.",
    steps: [
      {
        title: "Open Settings → Songs & Bible, then Bible",
        text: "**Installed** shows the Bibles you already have.",
        image: "1-open",
        alt: "The Songs & Bible settings with the Bible tab circled",
      },
      {
        title: "Choose a Bible and click Download & Import",
        text: "The list has Bibles in English, Malayalam, Hindi, Tamil, Telugu, Kannada, Marathi and Spanish. For some, a line below names who made them. Wait for **Import complete!** It can’t be done while the screens are on.",
        image: "2-download",
        alt: "Add a Bible, with the Download & Import button circled",
        choices: [
          {
            title: "All the Bibles you can download in StageFlo",
            items: [
              "**English:** King James Version, American Standard Version",
              "**Malayalam:** Malayalam Bible (BSI), the 1956 Malayalam Bible in English letters, Indian Revised Version",
              "**Hindi:** Indian Revised Version",
              "**Tamil:** Indian Revised Version",
              "**Telugu:** Indian Revised Version",
              "**Kannada:** Indian Revised Version",
              "**Marathi:** Indian Revised Version",
              "**Spanish:** Reina Valera 1909",
            ],
          },
        ],
      },
      {
        title: "Not in the list? Use a file",
        text: "Get a free Bible file from one of the places below, then click **Choose File…** and pick it. A zip file can stay as it is: no need to open it first.",
        image: "3-choose-file",
        alt: "Add a Bible, with the Choose File button circled",
        choices: [
          {
            title: "Gujarati, Bengali, Punjabi, Odia, Assamese and Nepali",
            links: [
              { label: "Gujarati", href: "https://ebible.org/Scriptures/guj2017_usfm.zip" },
              { label: "Bengali", href: "https://ebible.org/Scriptures/benirv_usfm.zip" },
              { label: "Punjabi", href: "https://ebible.org/Scriptures/pan_usfm.zip" },
              { label: "Odia", href: "https://ebible.org/Scriptures/ory_usfm.zip" },
              { label: "Assamese", href: "https://ebible.org/Scriptures/asmfb_usfm.zip" },
              { label: "Nepali", href: "https://ebible.org/Scriptures/npiulb_usfm.zip" },
            ],
            items: [
              "Click a language below to download its Bible from eBible.org as a zip file.",
              "In StageFlo, click **Choose File…** and pick that zip file.",
            ],
          },
          {
            title: "Bible List: more than 1,500 Bible files in one place",
            links: [{ label: "Open Bible List", href: "https://biblelist.netlify.app" }],
            items: [
              "Type a language or a Bible’s name in the search box. Files marked **B**, **Z** or **O** are kinds StageFlo can open.",
              "Click the download arrow beside the Bible. If it opens as a page of text, save that page: press **Ctrl + S** on Windows or **⌘ S** on a Mac.",
              "Other people made this list, and it holds Bibles that belong to a publisher, such as the NIV and the ESV. Ask the publisher what your church may show.",
            ],
          },
          {
            title: "eBible.org: free Bibles in hundreds of languages",
            links: [{ label: "The list on eBible.org", href: "https://ebible.org/find/" }],
            items: [
              "Find your language and click the Bible. On its page, find **USFM** in the list of downloads and click the file beside it. Its name ends in **_usfm.zip**.",
              "Bibles on a white background may be shared freely, though some not for profit. Those on a grey background need the owner’s permission.",
              "Most newer Bibles, such as the NIV and the ESV, belong to a publisher. Ask the publisher what your church may show.",
            ],
          },
          {
            title: "Open Bibles: older Bibles in many languages",
            links: [{ label: "Open Bibles on GitHub", href: "https://github.com/seven1m/open-bibles" }],
            items: [
              "Czech, Danish, Dutch, Finnish, German, Hungarian, Italian, Korean, Norwegian, Polish, Portuguese, Russian, Swedish, Tagalog, Vietnamese and more. The page lists the licence of each one.",
              "Click a file with **osis**, **zefania** or **usfx** in its name, then the download button above the text (**Download raw file**).",
              "For the King James Version, use the download in StageFlo instead.",
            ],
          },
        ],
      },
      {
        title: "Check the details and click Import",
        text: "StageFlo fills in the names, the language and the script from the file. Check them, and make the short name one you’ll recognise: it’s what you choose in the Bible tab.",
        image: "4-details",
        alt: "The details of a Malayalam Bible file with the Import button circled",
      },
      {
        title: "Choose it in the Bible tab",
        text: "The first box is your main Bible. Click **+** beside it to add a second one: both go on the screens together.",
        image: "5-use",
        alt: "The Bible tab with an English and a Malayalam Bible chosen, both circled",
      },
    ],
    footer: "To remove a Bible, click the bin beside it under Installed.",
  },
  {
    slug: "bible",
    cover: "4-paste-dialog",
    group: "Your library",
    title: "Put Bible passages in the plan",
    summary: "Search a verse, add it to the plan, or paste the sermon's whole list.",
    where: "StageFlo · Bible tab",
    lede: "Find a verse by reference or by its words, then add it to the plan, or paste every reference from the sermon notes at once.",
    before: {
      title: "Before you start",
      items: ["Download or import a Bible in **Settings → Songs & Bible**. The guide **Add a Bible** shows how."],
    },
    steps: [
      {
        title: "Search for the passage",
        text: "In the **Bible** tab, type a reference such as **John 3:16**, or a few words of the verse, and press Enter.",
        image: "1-search",
        alt: "The Bible tab with John 3:16 searched",
      },
      {
        title: "Click Add to Plan",
        text: "**Add to Plan**, above the slides, adds the passage to the open plan, at the end of the selected section.",
        image: "2-add-to-plan",
        alt: "Add to Plan above the slides circled",
      },
      {
        title: "Or paste the sermon's references",
        text: "The clipboard button beside the search box takes a whole list at once.",
        image: "3-paste-list",
        alt: "The paste references button circled",
      },
      {
        title: "Paste and add them all",
        text: "Paste references such as **John 3:16; Rom 8:28-30; Ps 23**, or one per line, and click **Add … to plan** (it counts them). They go in the order you pasted them.",
        image: "4-paste-dialog",
        alt: "The Paste references window",
      },
    ],
  },
  {
    slug: "songs",
    cover: "1-add-song",
    group: "Your library",
    title: "Add songs to your library",
    summary: "Type a new song, download a song pack, or import OpenLyrics files.",
    where: "StageFlo · Songs tab and Settings → Songs & Bible",
    lede: "Build your song library one song at a time, or bring in many at once.",
    steps: [
      {
        title: "Add one song",
        text: "In the **Songs** tab, click **+** beside the search box to type or paste a song, with its verses, choruses and languages.",
        image: "1-add-song",
        alt: "The Songs tab with the add song button circled",
      },
      {
        title: "Or download a song pack",
        text: "In **Settings → Songs & Bible**, choose a song pack and click **Download & Import Song Pack**.",
        image: "2-song-pack",
        alt: "Download & Import Song Pack circled",
      },
      {
        title: "Or import OpenLyrics files",
        text: "**Import…** beside **From a file** brings songs from other presentation apps that export OpenLyrics XML.",
        image: "3-openlyrics",
        alt: "The OpenLyrics Import button circled",
        tip: "**When a song is already there**, on the same page, chooses whether StageFlo keeps yours, replaces the words or adds only what is missing.",
      },
    ],
  },
  {
    slug: "backups",
    cover: "2-library-backup",
    group: "Your library",
    title: "Back up your library",
    summary: "Keep a copy of your songs, plans and slides, or move them to a new computer.",
    where: "StageFlo · Settings → Backup",
    lede: "A backup is one file with your whole library. StageFlo makes one every week, and you can make one at any time.",
    steps: [
      {
        title: "Open Settings → Backup",
        text: "StageFlo already backs up by itself once a week, never while you’re live, and keeps the last three. Click **Change…** to keep them on a USB stick or in OneDrive, in case the computer breaks.",
        image: "1-open",
        alt: "Settings with Backup circled",
      },
      {
        title: "Make one now: click Back Up Now",
        text: "This saves your plans, songs, Bibles, slides and settings. Picture and video files aren’t in it.",
        image: "2-library-backup",
        alt: "The Back Up Now button circled",
      },
      {
        title: "Moving to another computer? Save Everything",
        text: "**Save Everything…** makes one file that also holds your pictures, videos, backgrounds and overlays, so it is bigger.",
        image: "3-portable",
        alt: "The Save Everything button circled",
      },
      {
        title: "On the other computer, click Choose File",
        text: "Choose the backup file under **Bring back a backup**. Songs, slides and plans already there stay, and what is missing is added. Then set up the screens, phone PINs, phone link and cloud AI key again.",
        image: "4-import",
        alt: "The Choose File button circled",
        tip: "To share just one service, see Move a plan to another computer.",
      },
    ],
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
