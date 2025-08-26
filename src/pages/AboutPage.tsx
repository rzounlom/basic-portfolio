import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button, Alert } from "react-bootstrap";
import {
  FaArrowLeft,
  FaRocket,
  FaCode,
  FaUsers,
  FaLightbulb,
} from "react-icons/fa";
import NavigationBar from "../components/Navbar";

/**
 * AboutPage Component
 *
 * This page demonstrates the useNavigate hook, which allows for programmatic navigation.
 * Unlike the Link component which is declarative, useNavigate gives you imperative control
 * over navigation, useful for form submissions, conditional navigation, or navigation
 * after certain actions.
 *
 * Key concepts demonstrated:
 * - useNavigate hook for programmatic navigation
 * - Different navigation methods (push, replace, go back)
 * - Conditional navigation based on user actions
 */
const AboutPage: React.FC = () => {
  // useNavigate hook returns a function that can be used to navigate programmatically
  // This is different from Link component which is declarative
  const navigate = useNavigate();

  // Example function that demonstrates different navigation patterns
  const handleNavigationExample = (type: string) => {
    switch (type) {
      case "products":
        // Navigate to products page
        navigate("/products");
        break;
      case "home":
        // Navigate to home page
        navigate("/");
        break;
      case "contact":
        // Navigate to contact page
        navigate("/contact");
        break;
      case "back":
        // Go back to previous page in history
        navigate(-1);
        break;
      case "replace":
        // Replace current page in history (user can't go back to this page)
        navigate("/products", { replace: true });
        break;
      default:
        break;
    }
  };

  return (
    <div>
      <NavigationBar />

      <Container>
        {/* Header Section */}
        <Row className="mb-4">
          <Col>
            <div className="d-flex align-items-center mb-3">
              <Button
                variant="outline-secondary"
                onClick={() => navigate(-1)}
                className="me-3"
              >
                <FaArrowLeft className="me-1" />
                Go Back
              </Button>
              <h1 className="mb-0">About React Router</h1>
            </div>
            <p className="lead">
              Learn about the key concepts and features of React Router v6.
            </p>
          </Col>
        </Row>

        {/* Navigation Examples Section */}
        <Row className="mb-5">
          <Col md={8}>
            <Card className="mb-4">
              <Card.Header>
                <h4>
                  <FaRocket className="me-2" />
                  Programmatic Navigation Examples
                </h4>
              </Card.Header>
              <Card.Body>
                <p>
                  The <code>useNavigate</code> hook allows you to navigate
                  programmatically. Click the buttons below to see different
                  navigation patterns:
                </p>

                <div className="d-flex flex-wrap gap-2 mb-3">
                  <Button
                    variant="primary"
                    onClick={() => handleNavigationExample("products")}
                  >
                    Navigate to Products
                  </Button>
                  <Button
                    variant="success"
                    onClick={() => handleNavigationExample("home")}
                  >
                    Go to Home
                  </Button>
                  <Button
                    variant="info"
                    onClick={() => handleNavigationExample("contact")}
                  >
                    Contact Us
                  </Button>
                  <Button
                    variant="warning"
                    onClick={() => handleNavigationExample("back")}
                  >
                    Go Back
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleNavigationExample("replace")}
                  >
                    Replace with Products
                  </Button>
                </div>

                <Alert variant="info">
                  <strong>Note:</strong> The "Replace with Products" button uses{" "}
                  <code>
                    navigate('/products', {"{"} replace: true {"}"})
                  </code>
                  which replaces the current page in the browser history. This
                  means you won't be able to go back to this page using the
                  browser's back button.
                </Alert>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Header>
                <h5>
                  <FaCode className="me-2" />
                  Navigation Methods
                </h5>
              </Card.Header>
              <Card.Body>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <strong>navigate('/path')</strong>
                    <br />
                    <small>Navigate to a specific route</small>
                  </li>
                  <li className="mb-2">
                    <strong>navigate(-1)</strong>
                    <br />
                    <small>Go back one page in history</small>
                  </li>
                  <li className="mb-2">
                    <strong>navigate(1)</strong>
                    <br />
                    <small>Go forward one page in history</small>
                  </li>
                  <li className="mb-2">
                    <strong>
                      navigate('/path', {"{"} replace: true {"}"})
                    </strong>
                    <br />
                    <small>Replace current page in history</small>
                  </li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* React Router Concepts */}
        <Row className="mb-5">
          <Col md={6} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <FaLightbulb className="display-4 text-warning mb-3" />
                <Card.Title>Key Concepts</Card.Title>
                <ul>
                  <li>
                    <strong>createBrowserRouter:</strong> Modern router setup
                    using HTML5 History API
                  </li>
                  <li>
                    <strong>RouterProvider:</strong> Component that renders the
                    router
                  </li>
                  <li>
                    <strong>Link:</strong> Declarative navigation component
                  </li>
                  <li>
                    <strong>useNavigate:</strong> Hook for programmatic
                    navigation
                  </li>
                  <li>
                    <strong>useParams:</strong> Hook to access route parameters
                  </li>
                  <li>
                    <strong>useLocation:</strong> Hook to access current
                    location
                  </li>
                </ul>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <FaUsers className="display-4 text-primary mb-3" />
                <Card.Title>Best Practices</Card.Title>
                <ul>
                  <li>
                    Use <code>Link</code> for most navigation (declarative)
                  </li>
                  <li>
                    Use <code>useNavigate</code> for form submissions and
                    conditional navigation
                  </li>
                  <li>Always handle loading states when fetching data</li>
                  <li>Use meaningful route names and structure</li>
                  <li>Implement proper error boundaries for routes</li>
                  <li>Consider using nested routes for complex layouts</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Next Steps */}
        <Row>
          <Col>
            <Card className="bg-light">
              <Card.Body className="text-center">
                <h4>Ready to explore more?</h4>
                <p className="mb-3">
                  Check out the products page to see dynamic routing and data
                  fetching in action!
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate("/products")}
                >
                  <FaRocket className="me-2" />
                  Explore Products
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutPage;
