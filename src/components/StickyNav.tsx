import { useEffect, useState } from "react";
import NavigationMenu from "./NavigationMenu";

type StickyNavProps = {
  activeNavigationId: string | null;
  activeSectionId: string | null;
};

const StickyNav = ({
  activeNavigationId,
  activeSectionId,
}: StickyNavProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const header = document.getElementById("site-navigation");
    if (!header) {
      throw new Error("Sticky navigation requires the primary navigation header.");
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(!entry.isIntersecting);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`quick-nav${isVisible ? " quick-nav--visible" : ""}`}
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <NavigationMenu
        variant="sticky"
        activeNavigationId={activeNavigationId}
        activeSectionId={activeSectionId}
      />
    </div>
  );
};

export default StickyNav;
