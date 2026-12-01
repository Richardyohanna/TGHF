import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./Button";
import NavigationMenu from "./NavigationMenu";
import { useInvolvementModal } from "./involvementModalContext";

type NavbarProps = {
  activeNavigationId: string | null;
  activeSectionId: string | null;
};

const Navbar = ({ activeNavigationId, activeSectionId }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { openModal } = useInvolvementModal();

  const goToGetInvolved = () => {
    setMenuOpen(false);
    openModal("involvement");
  };

  return (
    <header
      id="site-navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
      className="sticky top-0 z-50 bg-white shadow-sm lg:relative"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 sm:py-2.5 lg:justify-around lg:px-8 lg:py-0">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="shrink-0"
          aria-label="The George Hopenest Foundation home"
        >
          <img
            src="/logo.webp"
            alt="The George Hopenest Foundation"
            width={512}
            height={445}
            fetchPriority="high"
            decoding="async"
            className="h-auto w-auto max-h-14 max-w-[90px] sm:max-h-16 sm:max-w-[100px] lg:max-h-[159px] lg:max-w-[181px]"
          />
        </Link>

        <div className="hidden flex-col items-end gap-10 lg:flex">
          <div className="flex items-center gap-3">
            <Button onClick={() => { openModal("donation"); }}>Support Our Mission</Button>
            <Button onClick={() => { openModal("partner"); }}>Partner With Us</Button>
          </div>

          <NavigationMenu
            variant="desktop"
            activeNavigationId={activeNavigationId}
            activeSectionId={activeSectionId}
          />
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-navigation" : undefined}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-md text-gray-800 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "menu"}
              initial={reduceMotion ? false : { opacity: 0, rotate: -35, scale: 0.85 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, rotate: 35, scale: 0.85 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              className="flex"
            >
              {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-gray-100 bg-white lg:hidden"
          >
            <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto px-4 py-3">
              <NavigationMenu
                variant="mobile"
                onNavigate={() => setMenuOpen(false)}
                activeNavigationId={activeNavigationId}
                activeSectionId={activeSectionId}
              />
              <div className="mt-4 flex flex-col gap-3 pb-2">
                <Button onClick={() => { setMenuOpen(false); openModal("donation"); }}>Donate Now</Button>
                <Button onClick={goToGetInvolved}>Get Involved</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
