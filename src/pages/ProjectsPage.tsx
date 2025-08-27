import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import {
  FaArrowLeft,
  FaCode,
  FaExternalLinkAlt,
  FaGithub,
} from "react-icons/fa";

import NavigationBar from "../components/Navbar";
import React from "react";
import portfolioData from "../data/portfolioData";
import { useNavigate } from "react-router-dom";

const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const { projects } = portfolioData;

  const categories = ["All", "Frontend", "Backend", "Full Stack"] as const;
  const [selectedCategory, setSelectedCategory] =
    React.useState<(typeof categories)[number]>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div>
      <NavigationBar />

      <Container>
        {/* Header Section */}
        <Row className="mb-4">
          <Col className="text-center">
            <div className="d-flex align-items-center justify-content-center mb-3">
              <Button
                variant="outline-secondary"
                className="me-3"
                onClick={() => navigate("/")}
              >
                <FaArrowLeft className="me-2" />
                Back to Home
              </Button>
            </div>
            <h1 className="display-4 fw-bold mb-3">
              <FaCode className="me-3 text-primary" />
              My Projects
            </h1>
            <p className="lead text-muted">
              Here's a collection of projects I've worked on. Each project
              represents different challenges and learning experiences in my
              development journey.
            </p>
          </Col>
        </Row>

        {/* Category Filter */}
        <Row className="mb-4">
          <Col className="text-center">
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category
                      ? "primary"
                      : "outline-primary"
                  }
                  onClick={() => setSelectedCategory(category)}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </Col>
        </Row>

        {/* Projects Grid */}
        <Row className="g-4 justify-content-center">
          {filteredProjects.map((project) => (
            <Col key={project.id} lg={6} xl={4}>
              <Card className="h-100 border-0 shadow-sm project-card">
                <Card.Img
                  variant="top"
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
                <Card.Body className="d-flex flex-column">
                  <div className="mb-2">
                    <Badge bg="secondary" className="me-2">
                      {project.category}
                    </Badge>
                  </div>

                  <Card.Title className="h5 fw-bold mb-3">
                    {project.title}
                  </Card.Title>

                  <Card.Text className="text-muted flex-grow-1">
                    {project.description}
                  </Card.Text>

                  <div className="mb-3">
                    <div className="d-flex flex-wrap gap-1">
                      {project.technologies.map((tech, index) => (
                        <Badge
                          key={index}
                          bg="light"
                          text="dark"
                          className="small"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto">
                    <div className="d-flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-fill"
                        onClick={() => navigate(`/projects/${project.id}`)}
                      >
                        <FaCode className="me-2" />
                        View Details
                      </Button>

                      <Button
                        variant="outline-secondary"
                        size="sm"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaGithub />
                      </Button>

                      <Button
                        variant="outline-secondary"
                        size="sm"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaExternalLinkAlt />
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* CTA Section */}
        <Row className="mt-5">
          <Col className="text-center">
            <Card className="bg-light border-0">
              <Card.Body className="py-5">
                <h3 className="mb-3">Interested in Working Together?</h3>
                <p className="text-muted mb-4">
                  I'm always open to discussing new opportunities and exciting
                  projects. Let's connect and see how we can work together!
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate("/contact")}
                >
                  <FaCode className="me-2" />
                  Get In Touch
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ProjectsPage;
