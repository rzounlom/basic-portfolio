import { Container, Nav, Navbar } from "react-bootstrap";
import { FaCode, FaEnvelope, FaHome } from "react-icons/fa";

import React from "react";

/**
 * Navbar Component
 *
 * This component creates a persistent navigation bar that appears
 * on all pages. It uses smooth scrolling for client-side navigation.
 *
 * Key concepts demonstrated:
 * - Smooth scrolling navigation (prevents page reloads)
 * - Bootstrap Navbar for styling
 * - React Icons for visual elements
 */
const NavigationBar: React.FC = () => {
  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 fixed-top">
      <Container>
        {/* Brand/Logo - using smooth scroll to home */}
        <Navbar.Brand
          onClick={() => scrollToSection("home")}
          style={{ cursor: "pointer" }}
        >
          <FaCode className="me-2" />
          Developer Portfolio
        </Navbar.Brand>

        {/* Hamburger menu for mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Navigation links */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link
              onClick={() => scrollToSection("home")}
              style={{ cursor: "pointer" }}
            >
              <FaHome className="me-1" />
              Home
            </Nav.Link>

            <Nav.Link
              onClick={() => scrollToSection("projects")}
              style={{ cursor: "pointer" }}
            >
              <FaCode className="me-1" />
              Projects
            </Nav.Link>

            <Nav.Link
              onClick={() => scrollToSection("contact")}
              style={{ cursor: "pointer" }}
            >
              <FaEnvelope className="me-1" />
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
