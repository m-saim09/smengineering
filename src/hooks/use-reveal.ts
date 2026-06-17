import { useEffect } from "react";

/**
 * Adds `.in-view` to any element with the `reveal` utility class
 * once it enters the viewport. One-shot, IntersectionObserver based.
 */
export function useReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/**
 * Counts up to `to` over `duration` ms once the target enters view.
 */
export function useCountUp(
  ref: React.RefObject<HTMLElement | null>,
  to: number,
  duration = 1800,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const v = Math.floor(eased * to);
        el.textContent = v.toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = to.toLocaleString();
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && run()),
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, to, duration]);
}
