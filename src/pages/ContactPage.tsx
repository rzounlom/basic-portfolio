import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
} from "react-bootstrap";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheck,
} from "react-icons/fa";
import NavigationBar from "../components/Navbar";

/**
 * ContactPage Component
 *
 * This page demonstrates form handling with React Router navigation.
 * It shows how to use the useNavigate hook for programmatic navigation
 * after form submission, which is a common pattern in web applications.
 *
 * Key concepts demonstrated:
 * - Form state management with useState
 * - Form validation
 * - useNavigate for post-submission navigation
 * - Conditional rendering based on form state
 * - Form submission handling
 */
const ContactPage: React.FC = () => {
  // useNavigate hook for programmatic navigation
  const navigate = useNavigate();

  // Form state management
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Handle input changes
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Show success state
      setIsSubmitted(true);

      // Navigate to home page after 3 seconds
      setTimeout(() => {
        navigate("/");
      }, 3000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrors({ submit: "Failed to send message. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success state
  if (isSubmitted) {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <NavigationBar />
        <Container className="flex-grow-1 d-flex align-items-center justify-content-center">
          <Row className="justify-content-center w-100">
            <Col md={8} className="text-center">
              <FaCheck className="display-1 text-success mb-4" />
              <h2 className="mb-4">Message Sent Successfully!</h2>
              <p className="lead mb-4">
                Thank you for contacting us. We'll get back to you as soon as
                possible.
              </p>
              <p className="text-muted">
                Redirecting to home page in a few seconds...
              </p>
              <Button variant="primary" onClick={() => navigate("/")}>
                Go Home Now
              </Button>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  return (
    <div>
      <NavigationBar />

      <Container>
        {/* Header Section */}
        <Row className="mb-4">
          <Col>
            <h1 className="mb-3">
              <FaEnvelope className="me-2" />
              Contact Us
            </h1>
            <p className="lead">
              Have questions about React Router? We'd love to hear from you!
            </p>
          </Col>
        </Row>

        <Row>
          {/* Contact Information */}
          <Col lg={4} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <h4 className="mb-4">Get in Touch</h4>

                <div className="mb-4">
                  <div className="d-flex align-items-center mb-3">
                    <FaEnvelope className="text-primary me-3" size={20} />
                    <div>
                      <strong>Email</strong>
                      <br />
                      <a href="mailto:info@reactrouterdemo.com">
                        info@reactrouterdemo.com
                      </a>
                    </div>
                  </div>

                  <div className="d-flex align-items-center mb-3">
                    <FaPhone className="text-primary me-3" size={20} />
                    <div>
                      <strong>Phone</strong>
                      <br />
                      <a href="tel:+1234567890">+1 (234) 567-890</a>
                    </div>
                  </div>

                  <div className="d-flex align-items-center">
                    <FaMapMarkerAlt className="text-primary me-3" size={20} />
                    <div>
                      <strong>Address</strong>
                      <br />
                      123 React Street
                      <br />
                      JavaScript City, JS 12345
                    </div>
                  </div>
                </div>

                <div className="bg-light p-3 rounded">
                  <h6>React Router Demo</h6>
                  <p className="mb-0 small">
                    This is a comprehensive demo showcasing React Router v6
                    concepts including routing, navigation, and dynamic
                    parameters.
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Contact Form */}
          <Col lg={8}>
            <Card>
              <Card.Body>
                <h4 className="mb-4">Send us a Message</h4>

                {errors.submit && (
                  <Alert variant="danger" className="mb-4">
                    {errors.submit}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          isInvalid={!!errors.name}
                          placeholder="Your full name"
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.name}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Email *</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          isInvalid={!!errors.email}
                          placeholder="your.email@example.com"
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.email}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject *</Form.Label>
                    <Form.Select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      isInvalid={!!errors.subject}
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="technical">Technical Support</option>
                      <option value="feedback">Feedback</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {errors.subject}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message *</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      isInvalid={!!errors.message}
                      placeholder="Tell us about your inquiry..."
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.message}
                    </Form.Control.Feedback>
                    <Form.Text className="text-muted">
                      Minimum 10 characters required
                    </Form.Text>
                  </Form.Group>

                  <div className="d-flex gap-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="me-2" />
                          Send Message
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="outline-secondary"
                      onClick={() => navigate("/")}
                    >
                      Cancel
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Navigation Examples */}
        <Row className="mt-5">
          <Col>
            <Card className="bg-light">
              <Card.Body className="text-center">
                <h5>Navigation Examples</h5>
                <p className="mb-3">
                  This page demonstrates form handling with React Router
                  navigation. After successful submission, the page
                  automatically redirects to the home page.
                </p>
                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  <Button
                    variant="outline-primary"
                    onClick={() => navigate("/products")}
                  >
                    Browse Products
                  </Button>
                  <Button
                    variant="outline-success"
                    onClick={() => navigate("/about")}
                  >
                    Learn More
                  </Button>
                  <Button variant="outline-info" onClick={() => navigate(-1)}>
                    Go Back
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ContactPage;
