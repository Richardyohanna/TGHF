import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const ScrollToTop = () => {
  const { hash, pathname, state } = useLocation();
  const navigationType = useNavigationType();
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const restoringImpactScroll =
    pathname === "/impact" &&
    state !== null &&
    typeof state === "object" &&
    "restoreImpactScroll" in state &&
    state.restoreImpactScroll === true;

  useLayoutEffect(() => {
    if (restoringImpactScroll) return;
    if (navigationType === "POP" && !hash) return;

    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
          });
        } else {
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        }
      });

      return () => window.cancelAnimationFrame(frame);
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [hash, navigationType, pathname, prefersReducedMotion, restoringImpactScroll]);

  return null;
};

export default ScrollToTop;
