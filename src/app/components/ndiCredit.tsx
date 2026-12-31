/** The line NDI's makers ask for on every page that mentions NDI, with a link to theirs. */
export default function NdiCredit({ className }: { className?: string }) {
  return (
    <small className={className}>
      NDI® is a registered trademark of Vizrt NDI AB.{" "}
      <a href="https://ndi.video/" target="_blank" rel="noopener noreferrer">ndi.video</a>
    </small>
  );
}
