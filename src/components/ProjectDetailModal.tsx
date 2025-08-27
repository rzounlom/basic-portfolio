import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  ListGroup,
  Row,
} from "react-bootstrap";
import {
  FaCalendar,
  FaCode,
  FaExternalLinkAlt,
  FaGithub,
  FaRocket,
  FaTag,
  FaUser,
} from "react-icons/fa";

import React from "react";
import portfolioData from "../data/portfolioData";

interface ProjectDetailModalProps {
  projectId: number | null;
  onClose: () => void;
  scrollToSection: (sectionId: string) => void;
}

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  projectId,
  onClose,
  scrollToSection,
}) => {
  const { projects } = portfolioData;

  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return null;
  }

  return (
    <div className="modal fade show" style={{ display: "block" }} tabIndex={-1}>
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Project Details</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <Container fluid>
              {/* Project Header */}
              <Row className="mb-5">
                <Col className="text-center">
                  <div className="mb-3">
                    <Badge bg="secondary" className="me-2">
                      {project.category}
                    </Badge>
                    <Badge bg="info" className="me-2">
                      <FaCalendar className="me-1" />
                      {project.duration}
                    </Badge>
                    <Badge bg="warning" text="dark">
                      <FaUser className="me-1" />
                      {project.teamSize}
                    </Badge>
                  </div>
                  <h1 className="display-4 fw-bold mb-3">{project.title}</h1>
                  <p className="lead text-muted">{project.description}</p>
                </Col>
              </Row>

              {/* Project Image */}
              <Row className="mb-5">
                <Col className="text-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="img-fluid rounded shadow"
                    style={{
                      width: "100%",
                      maxHeight: "500px",
                      objectFit: "cover",
                    }}
                  />
                </Col>
              </Row>

              <Row className="g-4 justify-content-center">
                {/* Project Details */}
                <Col lg={8}>
                  <Card className="border-0 shadow-sm mb-4">
                    <Card.Body className="p-4">
                      <h3 className="mb-4">Project Overview</h3>
                      <div
                        className="text-muted"
                        style={{ whiteSpace: "pre-line" }}
                      >
                        {project.longDescription}
                      </div>
                    </Card.Body>
                  </Card>

                  {/* Project Gallery */}
                  <Card className="border-0 shadow-sm mb-4">
                    <Card.Body className="p-4">
                      <h4 className="mb-4">Project Screenshots</h4>
                      <Row className="g-3 justify-content-center">
                        {project.gallery.map((image, index) => (
                          <Col key={index} xs={6} md={4}>
                            <img
                              src={image}
                              alt={`${project.title} screenshot ${index + 1}`}
                              className="img-fluid rounded shadow-sm project-gallery"
                              style={{ cursor: "pointer" }}
                              onClick={() => window.open(image, "_blank")}
                            />
                          </Col>
                        ))}
                      </Row>
                    </Card.Body>
                  </Card>
                </Col>

                {/* Project Sidebar */}
                <Col lg={4}>
                  {/* Technologies */}
                  <Card className="border-0 shadow-sm mb-4">
                    <Card.Body className="p-4">
                      <h5 className="mb-3">
                        <FaTag className="me-2 text-primary" />
                        Technologies Used
                      </h5>
                      <div className="d-flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <Badge key={index} bg="light" text="dark">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>

                  {/* Challenges & Solutions */}
                  <Card className="border-0 shadow-sm mb-4">
                    <Card.Body className="p-4">
                      <h5 className="mb-3">
                        <FaRocket className="me-2 text-primary" />
                        Key Challenges
                      </h5>
                      <ListGroup variant="flush" className="mb-3">
                        {project.challenges.map((challenge, index) => (
                          <ListGroup.Item key={index} className="px-0 py-2">
                            • {challenge}
                          </ListGroup.Item>
                        ))}
                      </ListGroup>

                      <h6 className="mt-4 mb-3">Solutions Implemented</h6>
                      <ListGroup variant="flush">
                        {project.solutions.map((solution, index) => (
                          <ListGroup.Item key={index} className="px-0 py-2">
                            • {solution}
                          </ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Card.Body>
                  </Card>

                  {/* Project Links */}
                  <Card className="border-0 shadow-sm">
                    <Card.Body className="p-4">
                      <h5 className="mb-3">Project Links</h5>
                      <div className="d-grid gap-2">
                        <Button
                          variant="primary"
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaGithub className="me-2" />
                          View on GitHub
                        </Button>
                        <Button
                          variant="outline-primary"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaExternalLinkAlt className="me-2" />
                          Live Demo
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              {/* CTA Section */}
              <Row className="mt-5">
                <Col className="text-center">
                  <Card className="bg-light border-0">
                    <Card.Body className="py-5">
                      <h3 className="mb-3">Interested in This Project?</h3>
                      <p className="text-muted mb-4">
                        I'm always open to discussing new opportunities and
                        exciting projects. Let's connect and see how we can work
                        together!
                      </p>
                      <div className="d-flex gap-3 justify-content-center">
                        <Button
                          variant="primary"
                          size="lg"
                          onClick={() => {
                            onClose();
                            scrollToSection("contact");
                          }}
                        >
                          <FaCode className="me-2" />
                          Get In Touch
                        </Button>
                        <Button
                          variant="outline-primary"
                          size="lg"
                          onClick={onClose}
                        >
                          <FaCode className="me-2" />
                          View All Projects
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
