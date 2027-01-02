/** The tutorial on YouTube for a guide. Its cover is /guides/videos/<slug>.jpg. */
export type GuideVideo = {
  id: string;
  title: string;
  length: string;
  /** When YouTube makes it public. Until then the guide doesn't show it. */
  from?: string;
};

export const VIDEO_PLAYLIST = "https://www.youtube.com/playlist?list=PLKHXhcLGvz4g";

/** How to install, and get past the computer's warning. The emails have the same two: supabase/functions/_shared/downloadEmails.ts. */
export const installVideos = {
  mac: { url: "https://youtu.be/8-NPAGBu-to", length: "0:53" },
  windows: { url: "https://youtu.be/TcjlZFhvd-I", length: "0:51" },
};

/** By guide slug. Add a tutorial here once it is uploaded and has its time on YouTube. */
export const guideVideos: Record<string, GuideVideo> = {
  "add-bible": { id: "7X4ZksQTxuQ", title: "Show Malayalam, English and transliteration on one church screen", length: "1:12" },
  songs: { id: "flAOTOyVDps", title: "Add a whole songbook to your church screens at once", length: "1:03" },
  "set-up-screens": { id: "aZtsUz2FqMs", title: "Set up your church screens", length: "0:45" },
  "sunday-template": { id: "R_ALzVONNVk", title: "Save your Sunday service as a template", length: "0:52" },
  sections: { id: "oJKuB0AtEOQ", title: "Organise your service plan into sections", length: "0:44" },
  "run-service": { id: "BluOCa_K7fA", title: "Run the whole service from your plan", length: "0:46" },
  bible: { id: "FJucmalq-Uw", title: "Put Bible verses in your service plan", length: "0:40" },
  "voice-to-verse": { id: "GiwjTXhorIs", title: "Let StageFlo listen for Bible verses", length: "1:01" },
  timers: { id: "b031LwVOflI", title: "Timers and messages for the stage", length: "0:40" },
  "quick-text": { id: "KKW8LS9rn5g", title: "Put any words on the screen in seconds", length: "0:36" },
  "team-phones": { id: "a2svdWMI6Jg", title: "Connect the whole team’s phones", length: "0:40" },
};
