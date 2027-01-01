import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

/**
 * True when the dark theme is showing. The server and the hydration pass both
 * assume dark (the site default), so the markup always matches; a visitor who
 * saved light flips right after.
 */
export function useIsDark() {
  const { resolvedTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  return hydrated ? resolvedTheme === "dark" : true;
}
