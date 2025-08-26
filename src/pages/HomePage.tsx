import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaArrowRight,
  FaRocket,
  FaCode,
  FaBook,
  FaBoxes,
} from "react-icons/fa";
import NavigationBar from "../components/Navbar";

/**
 * HomePage Component
 *
 * This is the main landing page of our React Router demo application.
 * It demonstrates several key concepts:
 *
 * 1. Using the Link component for navigation
 * 2. Creating a layout with persistent navigation
 * 3. Demonstrating different types of links and navigation patterns
 *
 * The Link component is the primary way to navigate between routes in React Router.
 * It renders as an <a> tag but handles navigation client-side without page reloads.
 */
const HomePage: React.FC = () => {
  return (
    <div>
      {/* Persistent navigation bar that appears on all pages */}
      <NavigationBar />

      <Container>
        {/* Hero Section */}
        <Row className="mb-5">
          <Col md={8} className="mx-auto text-center">
            <h1 className="display-4 mb-4">Welcome to React Router Basics</h1>
            <p className="lead mb-4">
              Learn the fundamentals of client-side routing with React Router
              v6. This demo covers everything from basic setup to advanced
              navigation patterns.
            </p>
            <div className="d-flex gap-3 justify-content-center">
              {/* 
                Link component examples:
                - 'to' prop specifies the destination route
                - Can be used with any clickable element
                - Prevents page reloads for better user experience
              */}
              <Link to="/about" className="btn btn-primary btn-lg">
                <FaRocket className="me-2" />
                Get Started
              </Link>
              <Link to="/products" className="btn btn-outline-primary btn-lg">
                <FaBoxes className="me-2" />
                View Products
              </Link>
            </div>
          </Col>
        </Row>

        {/* Features Section */}
        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <FaCode className="display-4 text-primary mb-3" />
                <Card.Title>Route Setup</Card.Title>
                <Card.Text>
                  Learn how to configure routes using createBrowserRouter and
                  set up your application's navigation structure.
                </Card.Text>
                <Link to="/about" className="btn btn-outline-primary">
                  Learn More <FaArrowRight className="ms-1" />
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <FaRocket className="display-4 text-success mb-3" />
                <Card.Title>Navigation</Card.Title>
                <Card.Text>
                  Master the Link component and useNavigate hook for seamless
                  client-side navigation throughout your app.
                </Card.Text>
                <Link to="/products" className="btn btn-outline-success">
                  Explore <FaArrowRight className="ms-1" />
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <FaBook className="display-4 text-info mb-3" />
                <Card.Title>Dynamic Routes</Card.Title>
                <Card.Text>
                  Discover how to create dynamic routes with parameters and
                  access them using useParams hook.
                </Card.Text>
                <Link to="/products" className="btn btn-outline-info">
                  Try It <FaArrowRight className="ms-1" />
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Quick Navigation Section */}
        <Row>
          <Col md={8} className="mx-auto">
            <Card className="bg-light">
              <Card.Body className="text-center">
                <h4 className="mb-3">Quick Navigation Examples</h4>
                <p className="mb-4">
                  Click the links below to see different navigation patterns in
                  action:
                </p>
                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  {/* 
                    Different types of Link usage:
                    - Simple text links
                    - Button-style links
                    - Links with icons
                    - Links to dynamic routes
                  */}
                  <Link
                    to="/about"
                    className="btn btn-outline-secondary btn-sm"
                  >
                    About Page
                  </Link>
                  <Link
                    to="/products"
                    className="btn btn-outline-secondary btn-sm"
                  >
                    Products List
                  </Link>
                  <Link
                    to="/products/1"
                    className="btn btn-outline-secondary btn-sm"
                  >
                    Product Detail (ID: 1)
                  </Link>
                  <Link
                    to="/contact"
                    className="btn btn-outline-secondary btn-sm"
                  >
                    Contact Us
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HomePage;
