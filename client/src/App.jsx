import React, { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import AppointmentPage from "./pages/AppointmentPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import HospitalPage from "./pages/HospitalPage.jsx";
import LabPage from "./pages/LabPage.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import QuickLoanPage from "./pages/QuickLoanPage.jsx";

const STORAGE_KEY = "dovail_user";

const getSavedUser = () => {
  try {
    const savedUser = localStorage.getItem(STORAGE_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("doctors");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [user, setUser] = useState(getSavedUser);

  const navigateTo = (page, data = null) => {
    const protectedPages = ["appointments", "profile", "loans"];

    if (data) {
      setSelectedDoctor(data);
    }

    if (protectedPages.includes(page) && !user) {
      setCurrentPage("auth");
      return;
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLoginSuccess = (data) => {
    setUser(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setCurrentPage("doctors");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateUser = (updatedData) => {
    setUser(updatedData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
    setSelectedDoctor(null);
    setCurrentPage("doctors");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "doctors":
        return <Home onBookDoctor={(doctor) => navigateTo("appointments", doctor)} />;

      case "appointments":
        return (
          <AppointmentPage
            doctor={selectedDoctor}
            user={user}
            onBack={() => navigateTo("doctors")}
          />
        );

      case "auth":
        return (
          <AuthPage
            onLoginSuccess={handleLoginSuccess}
            onBack={() => navigateTo("doctors")}
          />
        );

      case "hospitals":
        return <HospitalPage onBack={() => navigateTo("doctors")} />;

      case "labs":
        return <LabPage onBack={() => navigateTo("doctors")} />;

      case "membership":
        return <PricingPage onBack={() => navigateTo("doctors")} />;

      case "loans":
        return <QuickLoanPage user={user} onBack={() => navigateTo("doctors")} />;

      case "profile":
        return <ProfilePage user={user} onUpdateProfile={handleUpdateUser} />;

      default:
        return <Home onBookDoctor={(doctor) => navigateTo("appointments", doctor)} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col antialiased">
      <Navbar
        onNavigate={navigateTo}
        activePage={currentPage}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1 w-full bg-[#f8fafc]">
        <div className="w-full">
          {renderPage()}
        </div>
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}