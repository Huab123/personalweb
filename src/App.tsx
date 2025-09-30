import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import HobbiesPage from "./pages/HobbiesPage";
import ContactPage from "./pages/ContactPage";
import OtherWebsitesPage from "./pages/OtherWebsitesPage";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/hobbies" element={<HobbiesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/other" element={<OtherWebsitesPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;

