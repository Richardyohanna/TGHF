import { Route, Routes } from "react-router-dom";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import PagePlaceholder from "./components/PagePlaceholder";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import GetInvolved from "./pages/GetInvolved";
import Home from "./pages/Home";
import Impact from "./pages/Impact";
import ImpactStoryPage from "./pages/ImpactStoryPage";
import Programmes from "./pages/Programmes";

function App() {
  return (
    <MainLayout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programmes" element={<Programmes />} />
        <Route path="/programmes/:programmeId" element={<Programmes />} />
        <Route path="/impact/:slug" element={<ImpactStoryPage />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={<PagePlaceholder title="Page not found" />}
        />
      </Routes>
    </MainLayout>
  );
}

export default App;
