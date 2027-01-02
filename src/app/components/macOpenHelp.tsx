/** Opens System Settings at Privacy & Security, scrolled to Security. Works from macOS 13; older ones open the same page at its top. */
const SETTINGS_URL = "x-apple.systempreferences:com.apple.settings.PrivacySecurity.extension?Security";

/** The button to the right page of the Mac's settings, and a drawing of what to click there. */
export default function MacOpenHelp() {
  return (
    <div className="mac-open-help">
      <a className="mac-open-settings" href={SETTINGS_URL}>Open Privacy &amp; Security</a>
      <p className="mac-open-note mac-open-ask">If your browser asks, let it open System Settings.</p>
      <p className="mac-open-note">Look for this under Security:</p>
      <div className="mac-open-picture" role="img" aria-label="In System Settings, under Security, a line says StageFlo was blocked to protect your Mac. Click the Open Anyway button beside it.">
        <p>Security</p>
        <div>
          <span>“StageFlo” was blocked to protect your Mac.</span>
          <strong>Open Anyway</strong>
        </div>
      </div>
      <p className="mac-open-note">You only see this after trying to open StageFlo once. It stays there for about an hour.</p>
    </div>
  );
}
