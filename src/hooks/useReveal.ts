import { useEffect } from "react";

/**
 * Adds `.in-view` to any element with `.reveal`, `.reveal-left`,
 * `.reveal-right`, or `.reveal-scale` when it scrolls into view.
 * Re-runs on route change so newly mounted elements get observed.
 */
export function useReveal() {
  const pathname = typeof window !== "undefined" ? window.location.pathname : "";

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale"
    );

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("in-view");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}
