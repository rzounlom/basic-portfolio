import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import {
  FaCode,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaRocket,
} from "react-icons/fa";

import NavigationBar from "../components/Navbar";
import React from "react";
import portfolioData from "../data/portfolioData";

interface HomePageProps {
  scrollToSection: (sectionId: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ scrollToSection }) => {
  const { personal, skills, experiences } = portfolioData;

  return (
    <div>
      <NavigationBar />

      {/* Hero Section */}
      <section
        id="home"
        className="bg-primary text-white py-5"
        style={{ marginTop: "80px" }}
      >
        <Container>
          <Row className="align-items-center justify-content-center">
            <Col lg={8} className="text-center">
              <h1 className="display-4 fw-bold mb-4">
                Hi, I'm <span className="text-warning">{personal.name}</span>
              </h1>
              <p className="lead mb-4">{personal.tagline}</p>
              <div className="d-flex flex-wrap gap-3 justify-content-center">
                <Button
                  variant="warning"
                  size="lg"
                  onClick={() => scrollToSection("projects")}
                >
                  <FaRocket className="me-2" />
                  View My Work
                </Button>
                <Button
                  variant="outline-light"
                  size="lg"
                  onClick={() => scrollToSection("contact")}
                >
                  <FaEnvelope className="me-2" />
                  Get In Touch
                </Button>
              </div>
            </Col>
            <Col lg={4} className="text-center mt-4 mt-lg-0">
              <div
                className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center"
                style={{ width: "200px", height: "200px" }}
              >
                <FaCode size={80} className="text-primary" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Section */}
      <section className="py-5">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="display-5 fw-bold mb-4">About Me</h2>
              <p className="lead text-muted">{personal.about}</p>
            </Col>
          </Row>

          <Row className="g-4 justify-content-center">
            <Col md={6} lg={5}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="p-4">
                  <h4 className="mb-3">
                    <FaCode className="text-primary me-2" />
                    What I Do
                  </h4>
                  <p className="text-muted">{personal.about}</p>
                  <p className="text-muted">
                    My expertise includes React, TypeScript, Node.js, and cloud
                    technologies. I'm always learning and staying up-to-date
                    with the latest industry trends.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} lg={5}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="p-4">
                  <h4 className="mb-3">
                    <FaRocket className="text-primary me-2" />
                    My Approach
                  </h4>
                  <p className="text-muted">{personal.approach}</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Skills Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="display-5 fw-bold mb-4">Skills & Technologies</h2>
              <p className="lead text-muted">
                Here are the technologies I work with on a daily basis
              </p>
            </Col>
          </Row>

          <Row className="g-3 justify-content-center">
            {skills.map((skill, index) => (
              <Col key={index} xs={6} sm={4} md={3} lg={2}>
                <Badge
                  bg="primary"
                  className="p-3 w-100 text-center skills-badge"
                  style={{ fontSize: "0.9rem" }}
                >
                  {skill}
                </Badge>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Experience Section */}
      <section className="py-5">
        <Container>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="display-5 fw-bold mb-4">Work Experience</h2>
              <p className="lead text-muted">
                My professional journey in software development
              </p>
            </Col>
          </Row>

          <Row className="g-4 justify-content-center">
            {experiences.map((exp, index) => (
              <Col key={index} lg={4} md={6}>
                <Card className="h-100 border-0 shadow-sm experience-card">
                  <Card.Body className="p-4">
                    <h5 className="fw-bold mb-2">{exp.title}</h5>
                    <h6 className="text-primary mb-2">{exp.company}</h6>
                    <Badge bg="secondary" className="mb-3">
                      {exp.period}
                    </Badge>
                    <p className="text-muted mb-0">{exp.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary text-white">
        <Container>
          <Row className="text-center">
            <Col>
              <h2 className="display-5 fw-bold mb-4">
                Ready to Work Together?
              </h2>
              <p className="lead mb-4">
                Let's discuss your next project and bring your ideas to life
              </p>
              <Button
                variant="warning"
                size="lg"
                onClick={() => scrollToSection("contact")}
              >
                <FaEnvelope className="me-2" />
                Start a Conversation
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h5 className="mb-0">{personal.name}</h5>
              <p className="text-muted mb-0">{personal.title}</p>
            </Col>
            <Col md={6} className="text-md-end">
              <div className="d-flex gap-3 justify-content-md-end">
                <a
                  href="https://github.com"
                  className="text-white text-decoration-none social-icon"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://linkedin.com"
                  className="text-white text-decoration-none social-icon"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href="mailto:john@example.com"
                  className="text-white text-decoration-none social-icon"
                >
                  <FaEnvelope size={20} />
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};

export default HomePage;
