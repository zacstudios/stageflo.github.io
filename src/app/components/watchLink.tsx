import { installVideos } from "../guides/videos";

const LABELS = { mac: "Watch how on a Mac", windows: "Watch how on Windows" };

/** The button to the install video on YouTube. Its red play sign is the one in the emails (public/email/play.png). */
export default function WatchLink({ computer }: { computer: keyof typeof installVideos }) {
  const { url, length } = installVideos[computer];
  return (
    <a className="watch-link" href={url} target="_blank" rel="noopener noreferrer">
      <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true">
        <rect width="28" height="20" rx="5" fill="#ff0033" />
        <path d="M11 5.5v9l8-4.5z" fill="#fff" />
      </svg>
      {LABELS[computer]} ({length})
    </a>
  );
}
