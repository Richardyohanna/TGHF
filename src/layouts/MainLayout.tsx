
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import StickyNav from "../components/StickyNav";
import FloatingDonateButton from "../components/FloatingDonateButton";
import Footer from "../components/Footer";
import { InvolvementModalProvider } from "../components/InvolvementModal";

const homepageSectionIds = [
    "home",
    "who-we-are",
    "programmes",
    "impact-preview",
    "partnership",
    "contact",
];

const homepageSectionNavigationIds: Record<string, string> = {
    home: "home",
    "who-we-are": "about",
    programmes: "programmes",
    "impact-preview": "impact",
    partnership: "get-involved",
    contact: "contact",
};

const routeNavigationIds: Record<string, string> = {
    "/about": "about",
    "/programmes": "programmes",
    "/impact": "impact",
    "/get-involved": "get-involved",
    "/contact": "contact",
};

const MainLayout = ({ children }: { children: ReactNode }) => {
    const { hash, key, pathname } = useLocation();
    const [sectionState, setSectionState] = useState({
        locationKey: "",
        sectionId: "home",
    });
    const pendingSectionRef = useRef<string | null>(null);
    const requestedSectionId =
        pathname === "/" && homepageSectionIds.includes(hash.slice(1))
            ? hash.slice(1)
            : null;

    useEffect(() => {
        pendingSectionRef.current = requestedSectionId;
    }, [key, requestedSectionId]);

    useEffect(() => {
        if (pathname !== "/") return;

        let observer: IntersectionObserver | null = null;
        const intersectingSections = new Set<Element>();

        const observeHomepageSections = () => {
            observer?.disconnect();
            intersectingSections.clear();

            const primaryNavigation = document.getElementById("site-navigation");
            const isStickyHeader =
                primaryNavigation &&
                window.getComputedStyle(primaryNavigation).position === "sticky";
            const quickNavigation = document.querySelector(".quick-nav");
            const topOffset = isStickyHeader
                ? primaryNavigation.getBoundingClientRect().height
                : quickNavigation?.getBoundingClientRect().height || 45;
            const bottomOffset = Math.max(
                0,
                Math.min(
                    Math.round(window.innerHeight * 0.55),
                    window.innerHeight - topOffset - 80,
                ),
            );
            const rootMargin = `-${Math.ceil(topOffset)}px 0px -${bottomOffset}px 0px`;

            observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            intersectingSections.add(entry.target);
                        } else {
                            intersectingSections.delete(entry.target);
                        }
                    });

                    const activationLine =
                        topOffset +
                        (window.innerHeight - bottomOffset - topOffset) / 2;
                    const candidates = Array.from(intersectingSections).map(
                        (element) => ({
                            id: element.id,
                            bounds: element.getBoundingClientRect(),
                        }),
                    );
                    const activeSection =
                        candidates.find(
                            ({ bounds }) =>
                                bounds.top <= activationLine &&
                                bounds.bottom > activationLine,
                        ) ??
                        candidates.sort((a, b) => {
                            const distance = (bounds: DOMRect) =>
                                activationLine < bounds.top
                                    ? bounds.top - activationLine
                                    : activationLine > bounds.bottom
                                      ? activationLine - bounds.bottom
                                      : 0;
                            return distance(a.bounds) - distance(b.bounds);
                        })[0];

                    if (!activeSection) return;

                    const pendingSectionId = pendingSectionRef.current;
                    if (pendingSectionId) {
                        if (activeSection.id !== pendingSectionId) return;
                        pendingSectionRef.current = null;
                    }

                    setSectionState((current) =>
                        current.locationKey === key &&
                        current.sectionId === activeSection.id
                            ? current
                            : {
                                  locationKey: key,
                                  sectionId: activeSection.id,
                              },
                    );
                },
                { rootMargin, threshold: 0 },
            );

            homepageSectionIds.forEach((id) => {
                const section = document.getElementById(id);
                if (section) observer?.observe(section);
            });
        };

        observeHomepageSections();
        window.addEventListener("resize", observeHomepageSections);
        return () => {
            observer?.disconnect();
            window.removeEventListener("resize", observeHomepageSections);
        };
    }, [key, pathname]);

    const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
    const activeSectionId =
        sectionState.locationKey === key
            ? sectionState.sectionId
            : requestedSectionId ?? "home";
    const activeNavigationId =
        normalizedPathname === "/"
            ? homepageSectionNavigationIds[activeSectionId] ?? "home"
            : normalizedPathname.startsWith("/programmes/")
              ? "programmes"
              : routeNavigationIds[normalizedPathname] ?? null;
    const currentSectionId =
        normalizedPathname === "/"
            ? activeSectionId
            : normalizedPathname.startsWith("/programmes/")
              ? normalizedPathname.split("/")[2] ?? null
              : hash.slice(1) || null;

    return (
      <InvolvementModalProvider>
        <div className="min-h-screen">
            <Navbar
                activeNavigationId={activeNavigationId}
                activeSectionId={currentSectionId}
            />
            <StickyNav
                activeNavigationId={activeNavigationId}
                activeSectionId={currentSectionId}
            />

            {children}
            <FloatingDonateButton />
            <Footer />
        </div>
      </InvolvementModalProvider>
    )
}

export default MainLayout;