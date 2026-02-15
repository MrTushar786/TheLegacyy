import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Services from "../pages/Services";
import Home from "../pages/Home";
import CheckStatus from "../pages/CheckStatus";
import NotFound from "../pages/NotFound";

// Admin Imports
import AdminLayout from "../layout/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Bookings from "../pages/admin/Bookings";

export default function AppRouter() {
  return (
    <Routes>
      {/* Client Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/status" element={<CheckStatus />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="services" element={<Dashboard />} /> {/* Placeholder */}
        <Route path="clients" element={<Dashboard />} />  {/* Placeholder */}
        <Route path="settings" element={<Dashboard />} /> {/* Placeholder */}
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}