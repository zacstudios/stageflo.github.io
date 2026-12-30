"use client";

import { useRef, useState } from "react";
import Aurora, { PALETTES } from "./aurora";
import { useAutoplay, useTyped } from "./motion";
import styles from "./home.module.css";

/* Named verses in each language it listens in, and well-known stories (English and
   Malayalam) marked "Maybe". Bible text as in console.tsx. */
const HEARD = [
  { spoken: "Turn with me to Psalm twenty-three", lang: "en", ref: "Psalm 23:1", text: "The LORD is my shepherd; I shall not want.", kind: "Named" },
  { spoken: "भजन संहिता तेईस, वचन एक", lang: "hi", ref: "Psalm 23:1", text: "यहोवा मेरा चरवाहा है, मुझे कुछ घटी न होगी।", kind: "Named" },
  { spoken: "ഉല്പത്തി ഒന്നിന്റെ ഒന്ന്", lang: "ml", ref: "Genesis 1:1", text: "ആദിയിൽ ദൈവം ആകാശവും ഭൂമിയും സൃഷ്ടിച്ചു.", kind: "Named" },
  { spoken: "ஆதியாகமம் முதலாம் அதிகாரம் ஒன்றாம் வசனம்", lang: "ta", ref: "Genesis 1:1", text: "ஆதியிலே தேவன் வானத்தையும் பூமியையும் சிருஷ்டித்தார்.", kind: "Named" },
  { spoken: "మొదటి యోహాను నాలుగవ అధ్యాయం ఎనిమిదవ వచనం", lang: "te", ref: "1 John 4:8", text: "దేవుడు ప్రేమాస్వరూపి.", kind: "Named" },
  { spoken: "ಇಪ್ಪತ್ತಮೂರನೇ ಕೀರ್ತನೆ ಒಂದನೇ ವಚನ", lang: "kn", ref: "Psalm 23:1", text: "ಯೆಹೋವನು ನನಗೆ ಕುರುಬನು; ಕೊರತೆಪಡೆನು.", kind: "Named" },
  { spoken: "उत्पत्ती अध्याय एक वचन एक", lang: "mr", ref: "Genesis 1:1", text: "प्रारंभी देवाने आकाश व पृथ्वी ही निर्माण केली.", kind: "Named" },
  { spoken: "The shepherd boy with a sling and five stones", lang: "en", ref: "1 Samuel 17:45", text: "Then said David to the Philistine, Thou comest to me with a sword, and with a spear, and with a shield", kind: "Maybe" },
] as const;

/** The preacher speaks, the verse is found, and the operator decides. */
export default function Voice() {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [found, setFound] = useState(true);
  const [live, setLive] = useState<number | null>(null);
  const [tapped, setTapped] = useState(false);
  const item = HEARD[index];
  const { shown, done, start } = useTyped(item.spoken, item.lang);

  const listen = () => {
    setIndex((n) => (n + 1) % HEARD.length);
    setFound(false);
    start();
  };
  const { active, takeOver } = useAutoplay(
    root,
    (n) => {
      const beat = n % 3;
      if (beat === 0) {
        setTapped(true);
        window.setTimeout(() => setTapped(false), 260);
        setLive(index);
      } else if (beat === 1) listen();
      else setFound(true);
    },
    2600,
  );
  const card = found || (!active && done);
  const onScreen = live === null ? null : HEARD[live];

  return (
    <div ref={root} className={styles.voice} onPointerDown={takeOver} onKeyDown={takeOver}>
      <div className={styles.listen}>
        <button type="button" className={styles.mic} data-listening={active} aria-label="Hear another line" onClick={listen}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="2.5" width="6" height="11.5" rx="3" />
            <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5" />
          </svg>
        </button>
        <p className={styles.spoken} lang={item.lang}>{shown}</p>
      </div>

      <div className={styles.heard} aria-live={active ? "off" : "polite"}>
        {card ? (
          <div key={index} className={styles.verse}>
            <p className={styles.verseHead}>
              {item.ref} <span data-kind={item.kind}>{item.kind}</span>
            </p>
            <p lang={item.lang}>{item.text}</p>
            <button type="button" className={styles.sendLive} data-tapped={tapped} onClick={() => setLive(index)}>
              Send live
            </button>
          </div>
        ) : (
          <p className={styles.listening}>Listening for verses</p>
        )}
      </div>

      <div className={styles.bezel}>
        <div className={styles.screen}>
          <Aurora palette={PALETTES.Aurora} />
          {onScreen && (
            <div className={styles.words} key={live}>
              <p lang={onScreen.lang}>{onScreen.text}</p>
              <span className={styles.ref}>{onScreen.ref}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
