// The rules of the app. Nothing here touches the screen, so it is easy to test.
// The greeting is only an example. Replace it with the first real feature.

/** Picks a greeting for an hour from 0 to 23. */
export function greeting(hour: number): string {
  if (hour < 12) return "Good morning";
  return hour < 18 ? "Good afternoon" : "Good evening";
}
