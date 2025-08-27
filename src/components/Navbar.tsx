import { Container, Nav, Navbar } from "react-bootstrap";
import { FaCode, FaEnvelope, FaHome } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

import React from "react";

/**
 * Navbar Component
 *
 * This component creates a persistent navigation bar that appears
 * on all pages. It uses the Link component from react-router-dom for client-side navigation.
 *
 * Key concepts demonstrated:
 * - Link component for navigation (prevents page reloads)
 * - useLocation hook to determine current route for active styling
 * - Bootstrap Navbar for styling
 * - React Icons for visual elements
 */
const NavigationBar: React.FC = () => {
  // useLocation hook returns the current location object
  // We can use this to determine which nav item should be highlighted as active
  const location = useLocation();

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        {/* Brand/Logo - using Link to make it navigate to home */}
        <Navbar.Brand as={Link} to="/">
          <FaCode className="me-2" />
          Developer Portfolio
        </Navbar.Brand>

        {/* Hamburger menu for mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Navigation links */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {/* 
              Link component creates client-side navigation links
              - 'to' prop specifies the destination route
              - No page reload occurs when clicking these links
              - className can be used for styling, including active states
            */}
            <Nav.Link
              as={Link}
              to="/"
              className={location.pathname === "/" ? "active" : ""}
            >
              <FaHome className="me-1" />
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/projects"
              className={
                location.pathname.startsWith("/projects") ? "active" : ""
              }
            >
              <FaCode className="me-1" />
              Projects
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/contact"
              className={location.pathname === "/contact" ? "active" : ""}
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
