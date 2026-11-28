
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import StickyNav from "../components/StickyNav";
import FloatingDonateButton from "../components/FloatingDonateButton";
import Footer from "../components/Footer";

const MainLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="min-h-screen">
            <Navbar />
            <StickyNav />

            {children}
            <FloatingDonateButton />
            <Footer />
        </div>
    )
}

export default MainLayout;