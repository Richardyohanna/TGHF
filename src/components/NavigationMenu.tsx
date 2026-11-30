import { useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import {
  navigationItems,
  type NavigationItem,
  type NavigationLink,
} from "./navigationConfig";

type NavigationMenuProps = {
  variant: "desktop" | "sticky" | "mobile";
  onNavigate?: () => void;
  activeNavigationId: string | null;
  activeSectionId: string | null;
};

const NavigationMenu = ({
  variant,
  onNavigate,
  activeNavigationId,
  activeSectionId,
}: NavigationMenuProps) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const { pathname } = useLocation();
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const submenuRefs = useRef(new Map<string, HTMLUListElement>());
  const isMobile = variant === "mobile";
  const isSticky = variant === "sticky";

  const closeMenu = () => {
    setOpenMenu(null);
    onNavigate?.();
  };

  const focusSubmenuItem = (itemId: string, last = false) => {
    window.requestAnimationFrame(() => {
      const links = submenuRefs.current.get(itemId)?.querySelectorAll("a");
      if (!links?.length) return;
      (last ? links[links.length - 1] : links[0]).focus();
    });
  };

  const handleSubmenuKeyDown = (
    event: ReactKeyboardEvent<HTMLUListElement>,
  ) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    const links = Array.from(event.currentTarget.querySelectorAll("a"));
    if (links.length === 0) return;

    const activeIndex = links.findIndex((link) => link === event.target);
    const offset = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex =
      activeIndex < 0
        ? 0
        : (activeIndex + offset + links.length) % links.length;
    event.preventDefault();
    links[nextIndex].focus();
  };

  const isSubmenuLinkActive = (link: NavigationLink) => {
    const hashIndex = link.to.indexOf("#");
    const targetPath = hashIndex < 0 ? link.to : link.to.slice(0, hashIndex);
    const targetHash = hashIndex < 0 ? "" : link.to.slice(hashIndex + 1);
    const normalizedTargetPath = targetPath || "/";

    return (
      pathname === normalizedTargetPath &&
      (targetHash
        ? activeSectionId === targetHash
        : activeNavigationId === normalizedTargetPath)
    );
  };

  const renderSubmenuItem = (link: NavigationLink) => {
    const isActive = isSubmenuLinkActive(link);

    return (
    <li key={`${link.label}-${link.to}`}>
      <Link
        to={link.to}
        onClick={closeMenu}
        aria-current={isActive ? "location" : undefined}
        className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-blue ${
          isActive
            ? "bg-blue-50 font-semibold text-primary-blue"
            : "text-slate-700 hover:bg-green-50 hover:text-primary-blue"
        }`}
      >
        {link.label}
      </Link>
    </li>
    );
  };

  const renderDesktopItem = (item: NavigationItem) => {
    const hasChildren = Boolean(item.children?.length);
    const isOpen = openMenu === item.id;
    const isActive = activeNavigationId === item.id;

    return (
      <li
        key={item.id}
        className="relative"
        onMouseEnter={() => hasChildren && setOpenMenu(item.id)}
        onMouseLeave={(event) => {
          if (!event.currentTarget.contains(document.activeElement)) {
            setOpenMenu(null);
          }
        }}
        onFocus={(event) => {
          const focusEnteredFromOutside =
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget);
          if (hasChildren && focusEnteredFromOutside) {
            setOpenMenu(item.id);
          }
        }}
        onBlur={(event) => {
          const nextTarget = event.relatedTarget;
          if (
            !(nextTarget instanceof Node) ||
            !event.currentTarget.contains(nextTarget)
          ) {
            setOpenMenu(null);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpenMenu(null);
            triggerRefs.current.get(item.id)?.focus();
          } else if (event.key === "ArrowDown" && hasChildren) {
            event.preventDefault();
            setOpenMenu(item.id);
            focusSubmenuItem(item.id);
          } else if (event.key === "ArrowUp" && hasChildren) {
            event.preventDefault();
            setOpenMenu(item.id);
            focusSubmenuItem(item.id, true);
          }
        }}
      >
        <div className="flex items-center">
          <Link
            to={item.to}
            onClick={() => setOpenMenu(null)}
            aria-current={
              isActive ? (pathname === item.to ? "page" : "location") : undefined
            }
            className={
              isSticky
                ? `quick-nav__link${isActive ? " quick-nav__link--active" : ""}`
                : `flex min-h-11 items-center border-b-2 px-1 pb-1 text-sm font-medium transition-colors xl:text-base ${
                    isActive
                      ? "border-primary-blue text-primary-blue"
                      : "border-transparent text-gray-800 hover:border-primary-blue hover:text-primary-blue"
                  }`
            }
          >
            {item.label}
          </Link>

          {hasChildren && (
            <button
              ref={(element) => {
                if (element) triggerRefs.current.set(item.id, element);
                else triggerRefs.current.delete(item.id);
              }}
              type="button"
              aria-label={`${isOpen ? "Close" : "Open"} ${item.label} submenu`}
              aria-haspopup="true"
              aria-expanded={isOpen}
              aria-controls={`${variant}-submenu-${item.id}`}
              onClick={() =>
                setOpenMenu((current) => (current === item.id ? null : item.id))
              }
              className={`inline-flex size-8 shrink-0 items-center justify-center rounded-md text-primary-blue transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-blue ${
                isSticky ? "ml-0" : "ml-0.5"
              }`}
            >
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {hasChildren && isOpen && (
            <motion.div
              id={`${variant}-submenu-${item.id}`}
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              className={`absolute top-full z-[70] w-max max-w-[min(90vw,22rem)] pt-2 ${
                item.id === "impact" ? "right-0" : "left-0"
              }`}
            >
              <ul
                ref={(element) => {
                  if (element) submenuRefs.current.set(item.id, element);
                  else submenuRefs.current.delete(item.id);
                }}
                aria-label={`${item.label} sections`}
                onKeyDown={handleSubmenuKeyDown}
                className="max-h-[min(70vh,28rem)] min-w-56 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                {item.children?.map(renderSubmenuItem)}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </li>
    );
  };

  const renderMobileItem = (item: NavigationItem) => {
    const hasChildren = Boolean(item.children?.length);
    const isOpen = openMenu === item.id;
    const isActive = activeNavigationId === item.id;

    return (
      <li key={item.id} className="border-b border-slate-100 last:border-0">
        <div className="flex items-center gap-2">
          <Link
            to={item.to}
            onClick={closeMenu}
            aria-current={
              isActive ? (pathname === item.to ? "page" : "location") : undefined
            }
            className={`flex min-h-12 flex-1 items-center py-3 text-sm font-semibold transition-colors ${
              isActive
                ? "text-primary-blue"
                : "text-gray-800 hover:text-primary-blue"
            }`}
          >
            {item.label}
          </Link>

          {hasChildren && (
            <button
              type="button"
              aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label} submenu`}
              aria-expanded={isOpen}
              aria-controls={`mobile-submenu-${item.id}`}
              onClick={() =>
                setOpenMenu((current) => (current === item.id ? null : item.id))
              }
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-primary-blue transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-blue"
            >
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {hasChildren && isOpen && (
            <motion.div
              id={`mobile-submenu-${item.id}`}
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
              className="overflow-hidden"
            >
              <ul className="mb-3 ml-2 border-l-2 border-primary-blue/15 pl-3">
                {item.children?.map((link) => (
                  <li key={`${link.label}-${link.to}`}>
                    <Link
                      to={link.to}
                      onClick={closeMenu}
                      aria-current={
                        isSubmenuLinkActive(link) ? "location" : undefined
                      }
                      className={`flex min-h-11 items-center rounded-md px-3 py-2 text-sm leading-snug transition-colors ${
                        isSubmenuLinkActive(link)
                          ? "bg-blue-50 font-semibold text-primary-blue"
                          : "text-slate-700 hover:bg-green-50 hover:text-primary-blue"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </li>
    );
  };

  return (
    <nav
      aria-label={
        isMobile
          ? "Mobile navigation"
          : isSticky
            ? "Sticky page navigation"
            : "Main navigation"
      }
      className={
        isMobile ? "w-full" : isSticky ? "quick-nav__nav" : undefined
      }
    >
      <ul
        className={
          isMobile
            ? "w-full"
            : isSticky
              ? "quick-nav__scroller"
              : "flex items-center gap-3 xl:gap-5"
        }
      >
        {navigationItems.map((item) =>
          isMobile ? renderMobileItem(item) : renderDesktopItem(item),
        )}
      </ul>
    </nav>
  );
};

export default NavigationMenu;
