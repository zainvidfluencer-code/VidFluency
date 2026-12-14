export type BookingLocation =
  | "header"
  | "hero"
  | "free-section"
  | "services"
  | "process"
  | "final-cta"
  | "footer";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackBookingClick(location: BookingLocation) {
  if (typeof window === "undefined") return;

  window.plausible?.("Book a call", { props: { location } });
  window.gtag?.("event", "book_a_call", { event_category: "conversion", location });
  window.dataLayer?.push({ event: "book_a_call", location });
}
