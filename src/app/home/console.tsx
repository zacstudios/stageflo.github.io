"use client";

import { useRef, useState } from "react";
import Aurora, { PALETTES } from "./aurora";
import { useAutoplay } from "./motion";
import { MotionSwitch } from "./motionSwitch";
import styles from "./home.module.css";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ml", label: "മലയാളം" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "mr", label: "मराठी" },
] as const;

type Code = (typeof LANGUAGES)[number]["code"];

/* Bible text checked against the Bibles StageFlo offers. Kannada and Marathi are the Indian Revised Version
   (Bridge Connectivity Solutions, CC BY-SA 4.0), credited through the footer link; the rest is public domain. */
const SLIDES: { ref: string; text: Record<Code, string> }[] = [
  {
    ref: "Psalm 23:1",
    text: {
      en: "The LORD is my shepherd; I shall not want.",
      ml: "യഹോവ എന്റെ ഇടയനാകുന്നു; എനിക്കു മുട്ടുണ്ടാകയില്ല.",
      hi: "यहोवा मेरा चरवाहा है, मुझे कुछ घटी न होगी।",
      ta: "கர்த்தர் என் மேய்ப்பராயிருக்கிறார்; நான் தாழ்ச்சியடையேன்.",
      te: "యెహోవా నా కాపరి నాకు లేమి కలుగదు.",
      kn: "ಯೆಹೋವನು ನನಗೆ ಕುರುಬನು; ಕೊರತೆಪಡೆನು.",
      mr: "परमेश्वर माझा मेंढपाळ आहे, मला कशाचीही उणीव भासणार नाही.",
    },
  },
  {
    ref: "Genesis 1:1",
    text: {
      en: "In the beginning God created the heaven and the earth.",
      ml: "ആദിയിൽ ദൈവം ആകാശവും ഭൂമിയും സൃഷ്ടിച്ചു.",
      hi: "आदि में परमेश्वर ने आकाश और पृथ्वी की सृष्टि की।",
      ta: "ஆதியிலே தேவன் வானத்தையும் பூமியையும் சிருஷ்டித்தார்.",
      te: "ఆదియందు దేవుడు భూమ్యాకాశములను సృజించెను.",
      kn: "ಆದಿಯಲ್ಲಿ ದೇವರು ಆಕಾಶವನ್ನು, ಭೂಮಿಯನ್ನು ಸೃಷ್ಟಿಮಾಡಿದನು.",
      mr: "प्रारंभी देवाने आकाश व पृथ्वी ही निर्माण केली.",
    },
  },
  {
    ref: "1 John 4:8",
    text: {
      en: "God is love.",
      ml: "ദൈവം സ്നേഹം തന്നേ.",
      hi: "परमेश्वर प्रेम है।",
      ta: "தேவன் அன்பாகவே இருக்கிறார்.",
      te: "దేవుడు ప్రేమాస్వరూపి.",
      kn: "ದೇವರು ಪ್ರೀತಿಸ್ವರೂಪನಾಗಿದ್ದಾನೆ.",
      mr: "देव प्रीती आहे.",
    },
  },
];

const OUTPUTS = ["Projector", "Stage", "Livestream"] as const;
type Output = (typeof OUTPUTS)[number];

/* What the console does by itself until someone presses a key: a new slide in each language, then the other screens. */
const DEMO: (Code | Output)[] = ["hi", "ta", "te", "kn", "mr", "en", "ml", "Stage", "Livestream", "Projector"];

export default function Console() {
  const root = useRef<HTMLDivElement>(null);
  const [tapped, setTapped] = useState<string | null>(null);
  const [slide, setSlide] = useState(0);
  const [output, setOutput] = useState<Output>("Projector");
  const [shown, setShown] = useState<Code[]>(["ml", "en"]);

  const current = SLIDES[slide];
  const next = SLIDES[(slide + 1) % SLIDES.length];
  const step = (by: number) => setSlide((s) => (s + by + SLIDES.length) % SLIDES.length);

  // Two languages at a time: a third replaces the older one, and one always stays on.
  const toggle = (code: Code) =>
    setShown((now) => {
      if (now.includes(code)) return now.length > 1 ? now.filter((c) => c !== code) : now;
      return [code, ...now].slice(0, 2);
    });

  const { active, takeOver } = useAutoplay(
    root,
    (n) => {
      const move = DEMO[n % DEMO.length];
      setTapped(move);
      window.setTimeout(() => setTapped(null), 260);
      if (move === "Projector" || move === "Stage" || move === "Livestream") return setOutput(move);
      step(1);
      setShown(move === "en" ? ["en", "ml"] : [move, "en"]); // English stays, so the pair can be compared
    },
    2600,
  );

  const lines = output === "Livestream" ? shown.slice(0, 1) : shown;

  return (
    <div
      ref={root}
      className={styles.console}
      role="group"
      aria-label="Try StageFlo: change the slide, the languages and the screen"
      onPointerDown={takeOver}
      onKeyDown={takeOver}
    >
      <div className={styles.bezel}>
        <div className={styles.screen} data-output={output}>
          {output === "Projector" && <Aurora palette={PALETTES.Aurora} />}
          <div className={styles.words} key={`${slide}-${output}`} aria-live={active ? "off" : "polite"}>
            {lines.map((code) => (
              <p key={code} lang={code}>{current.text[code]}</p>
            ))}
            <span className={styles.ref}>{current.ref}</span>
          </div>
          {output === "Stage" && (
            <p className={styles.upNext} lang={shown[0]}>{next.text[shown[0]]}</p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.tray} role="group" aria-label="Screen">
          {OUTPUTS.map((name) => (
            <button key={name} type="button" aria-pressed={output === name} onClick={() => setOutput(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className={styles.steps}>
          <MotionSwitch />
          <button type="button" className={styles.key} aria-label="Previous slide" onClick={() => step(-1)}>
            <Chevron back />
          </button>
          <button type="button" className={`${styles.key} ${styles.nextKey}`} data-tapped={tapped === "next"} onClick={() => step(1)}>
            Next <Chevron />
          </button>
        </div>
      </div>

      <div className={styles.languages} role="group" aria-label="Languages on the screen">
        {LANGUAGES.map(({ code, label }) => (
          <button
            key={code}
            type="button"
            lang={code}
            className={styles.key}
            aria-pressed={shown.includes(code)}
            data-tapped={tapped === code}
            onClick={() => toggle(code)}
          >
            <i aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Chevron({ back = false }: { back?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}
