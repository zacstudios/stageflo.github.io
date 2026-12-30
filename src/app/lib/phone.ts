import { useSyncExternalStore } from "react";


/** Phones and tablets, which cannot run StageFlo. An iPad says it is a Mac, but Macs have no touch. */
export function isPhone(): boolean {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

const never = () => () => {};

/** False while the page is being built and until it knows, so computers never see it change. */
export function useOnPhone(): boolean {
  return useSyncExternalStore(never, isPhone, () => false);
}
