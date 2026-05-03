import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layouts
import MarketingLayout from "./layouts/MarketingLayout";
import AppLayout from "./layouts/AppLayout";
import OnboardingLayout from "./layouts/OnboardingLayout";

// Marketing Pages
import Home from "./pages/marketing/Home";
import Features from "./pages/marketing/Features";
import Pricing from "./pages/marketing/Pricing";
import About from "./pages/marketing/About";
import Contact from "./pages/marketing/Contact";
import Legal from "./pages/marketing/Legal";

// Auth Pages
import SignIn from "./pages/auth/SignIn";
import SignUp from "./pages/auth/SignUp";
import ResetPassword from "./pages/auth/ResetPassword";

// Onboarding Pages
import Welcome from "./pages/onboarding/Welcome";
import Profile from "./pages/onboarding/Profile";
import Workspace from "./pages/onboarding/Workspace";
import Invite from "./pages/onboarding/Invite";
import Bank from "./pages/onboarding/Bank";
import Upload from "./pages/onboarding/Upload";
import Goals from "./pages/onboarding/Goals";
import Complete from "./pages/onboarding/Complete";

// App Pages
import Dashboard from "./pages/app/Dashboard";
import Inbox from "./pages/app/Inbox";
import Banking from "./pages/app/Banking";
import Transactions from "./pages/app/Transactions";
import CsvImport from "./pages/app/CsvImport";
import Customers from "./pages/app/Customers";
import Projects from "./pages/app/Projects";
import Invoices from "./pages/app/Invoices";
import Receipts from "./pages/app/Receipts";
import Reports from "./pages/app/Reports";
import Tax from "./pages/app/Tax";
import Settings from "./pages/app/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Marketing Site */}
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
        </Route>

        {/* Auth */}
        <Route path="/login" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Onboarding */}
        <Route path="/onboarding" element={<OnboardingLayout />}>
          <Route index element={<Navigate to="welcome" replace />} />
          <Route path="welcome" element={<Welcome />} />
          <Route path="profile" element={<Profile />} />
          <Route path="workspace" element={<Workspace />} />
          <Route path="invite" element={<Invite />} />
          <Route path="bank" element={<Bank />} />
          <Route path="upload" element={<Upload />} />
          <Route path="goals" element={<Goals />} />
          <Route path="complete" element={<Complete />} />
        </Route>

        {/* Authenticated App */}
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="banking/*" element={<Banking />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="transactions/import" element={<CsvImport />} />
          <Route path="customers/*" element={<Customers />} />
          <Route path="projects/*" element={<Projects />} />
          <Route path="invoices/*" element={<Invoices />} />
          <Route path="receipts/*" element={<Receipts />} />
          <Route path="reports" element={<Reports />} />
          <Route path="tax" element={<Tax />} />
          <Route path="settings/*" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
