// What each email says. How they look and are sent is in email.ts.

import type { Email, Part } from "./email.ts";
import { newestDownloadUrl } from "./newestDownload.ts";

const SITE = "https://stageflo.app";
const ASKED_FOR_IT = "You get this email because you asked for a StageFlo download.";
const TICKED_THE_BOX = "You get this email because you asked for StageFlo tips and news.";

/** Someone signed up on a phone, so we do not know which computer it is for. */
const forAnyComputer = (url: string) => /^https:\/\/stageflo\.app\/get\/?$/.test(url);

function downloadParts(signedUpFor: string): Part[] {
  if (!forAnyComputer(signedUpFor)) {
    return [
      { text: "Here is your download. The button always gives you the newest version." },
      { buttons: [{ label: "Download StageFlo", url: newestDownloadUrl(signedUpFor) }] },
    ];
  }
  return [
    { text: "**Open this email on the computer you will use for StageFlo**, then choose which one it is." },
    {
      buttons: [
        { label: "Download for Mac", url: `${SITE}/get/?for=mac` },
        { label: "Download for Windows", url: `${SITE}/get/?for=windows` },
      ],
    },
    {
      text: `Mac from 2020 or earlier? It may need the [Intel Mac version](${SITE}/get/?for=mac-intel). Apple menu, then About This Mac, shows which chip it has.`,
    },
  ];
}

// The website has the same two videos: src/app/guides/videos.ts.
const MAC_HELP: Part[] = [
  { text: "**Mac:** move StageFlo to Applications and open it once. Then go to System Settings, Privacy & Security, and click Open Anyway." },
  { video: "Watch how on a Mac (0:53)", url: "https://youtu.be/8-NPAGBu-to" },
];
const WINDOWS_HELP: Part[] = [
  { text: "**Windows:** click More info, then Run anyway." },
  { video: "Watch how on Windows (0:51)", url: "https://youtu.be/TcjlZFhvd-I" },
];

/** Only the help for the computer they chose, or both when we do not know which it is. */
function installHelp(signedUpFor: string): Part[] {
  const url = newestDownloadUrl(signedUpFor);
  const lines = url.includes("for=windows") ? WINDOWS_HELP : url.includes("for=mac") ? MAC_HELP : [...MAC_HELP, ...WINDOWS_HELP];
  return [
    { heading: "If your computer warns you" },
    ...lines,
    { text: `[Help with installing](${SITE}/guides/fix-a-problem/#installation-troubleshooting)` },
    { text: "Stuck, or have a question? Just reply to this email." },
  ];
}

export const welcomeEmail = (signedUpFor: string): Email => ({
  subject: "Your StageFlo download",
  preview: "The newest version, and what to do if your computer warns you.",
  title: "Welcome to StageFlo",
  parts: [...downloadParts(signedUpFor), ...installHelp(signedUpFor)],
  reason: ASKED_FOR_IT,
});

export const downloadAgainEmail = (signedUpFor: string): Email => ({
  ...welcomeEmail(signedUpFor),
  subject: "Your StageFlo download, again",
  title: "Welcome back to StageFlo",
});

export type Tip = 2 | 3 | 4;

/** The three emails after the welcome, for people who asked for them. */
export function tipEmail(tip: Tip, signedUpFor: string): Email {
  if (tip === 2) {
    return {
      subject: "Put your first song on the screen",
      preview: "Three steps, and no projector needed to try it.",
      title: "Put your first song on the screen",
      parts: [
        { text: "The best way to get to know StageFlo is to show one song." },
        {
          steps: [
            "In the **Songs** tab, click **+** and type or paste a song.",
            "Add it to your plan.",
            "Double-click it in the plan. It’s live. Press **→** for the next slide.",
          ],
        },
        { image: `${SITE}/email/first-song.png`, alt: "StageFlo’s preview with a song live", width: 420 },
        { text: "No projector nearby? The preview shows what would be on the screen. A song can also have more than one language on the same slide." },
        { buttons: [{ label: "See it step by step", url: `${SITE}/guides/run-service/` }] },
        { text: `Not installed yet? [Get StageFlo](${newestDownloadUrl(signedUpFor)})` },
      ],
      reason: TICKED_THE_BOX,
    };
  }
  if (tip === 3) {
    return {
      subject: "Bring your songs with you",
      preview: "You don’t have to type them all again.",
      title: "Bring your songs with you",
      parts: [
        { text: "You don’t have to type all your songs again. StageFlo can take them from:" },
        {
          list: [
            "**OpenLyrics files**, which many other worship apps can save",
            "**A song pack**, ready to download inside StageFlo",
            "**PowerPoint files**, which come in as slides",
          ],
        },
        { buttons: [{ label: "See how to add songs", url: `${SITE}/guides/songs/` }] },
        { text: "**Moving from another app?** Reply and tell us which one you use now. We’ll help you bring your songs across." },
      ],
      reason: TICKED_THE_BOX,
    };
  }
  return {
    subject: "Ready for Sunday?",
    preview: "A short checklist, and how StageFlo finds the verse for you.",
    title: "Ready for Sunday?",
    parts: [
      { text: "Three things to check before the service:" },
      {
        steps: [
          `Connect the projector and [choose what each screen shows](${SITE}/guides/set-up-screens/).`,
          "Put the songs and Bible readings in your plan, in order.",
          "Go through it once with the **→** key.",
        ],
      },
      { heading: "Let StageFlo find the verses" },
      { text: "While the preacher speaks, StageFlo listens and has the Bible verse ready. Nothing goes on the screen until you click **Send live**." },
      { image: `${SITE}/guides/voice-to-verse/4-heard.png`, alt: "StageFlo showing John 3:16 after hearing the preacher name it", width: 420 },
      { text: "It understands English, Malayalam, Hindi, Tamil, Telugu, Kannada and Marathi. Set it up before Sunday, because it needs one download first." },
      { buttons: [{ label: "Set it up", url: `${SITE}/guides/voice-to-verse/` }] },
      { text: "After the service, reply and tell us how it went. We read every email." },
    ],
    reason: TICKED_THE_BOX,
  };
}
