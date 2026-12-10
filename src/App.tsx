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
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./components/admin/AdminLayout";
import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminImpacts from "./pages/admin/AdminImpacts";
import CreateImpact from "./pages/admin/CreateImpact";
import EditImpact from "./pages/admin/EditImpact";
import DonationResult from "./pages/DonationResult";
import AdminDonations from "./pages/admin/AdminDonations";

function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="impacts" element={<AdminImpacts />} />
        <Route path="impacts/new" element={<CreateImpact />} />
        <Route path="impacts/:id/edit" element={<EditImpact />} />
        <Route path="donations" element={<AdminDonations />} />
      </Route>
      <Route
        path="/donation/result"
        element={
          <MainLayout>
            <ScrollToTop />
            <DonationResult />
          </MainLayout>
        }
      />
      <Route
        path="*"
        element={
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
              <Route path="*" element={<PagePlaceholder title="Page not found" />} />
            </Routes>
          </MainLayout>
        }
      />
    </Routes>
  );
}

export default App;
