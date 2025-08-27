import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import React, { useState } from "react";

import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import ProjectDetailModal from "./components/ProjectDetailModal";
import ProjectsPage from "./pages/ProjectsPage";

const App: React.FC = () => {
  // Project detail modal state
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Handle project selection
  const handleProjectSelect = (projectId: number) => {
    setSelectedProject(projectId);
  };

  // Handle modal close
  const handleModalClose = () => {
    setSelectedProject(null);
  };

  return (
    <div className="App">
      {/* Home Section */}
      <HomePage scrollToSection={scrollToSection} />

      {/* Projects Section */}
      <ProjectsPage
        scrollToSection={scrollToSection}
        onProjectSelect={handleProjectSelect}
      />

      {/* Contact Section */}
      <ContactPage scrollToSection={scrollToSection} />

      {/* Project Detail Modal */}
      <ProjectDetailModal
        projectId={selectedProject}
        onClose={handleModalClose}
        scrollToSection={scrollToSection}
      />
    </div>
  );
};

export default App;
