import { useState } from "react";
import { Container, Card, Badge, Row, Col } from "react-bootstrap";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import weathgerproject from "@/assets/weathgerproject.png";
import calculatorimg from "@/assets/calculatorimg.png"

const ProjectsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const projects = [
    {
      title: "Weather Application",
      description:
        "Real-time weather application with geolocation support, Live forecasts, and beautiful weather animations. Integrated with Current Weather API.",
      image: "bi-cloud-sun-fill",
      technologies: [
        "javascript",
        "bootstrap",
        "API Integration",
        "Geolocation",
       

      ],
       link: "https://react-weather-project-azure.vercel.app/",
      color: "warning",
      features: [
        "Live Weather Data",
        "Location Detection",
        "Live Forecast",
        "Weather Animations",
      ],
      
      // ✅ Added screenshot only for this project
      screenshot: weathgerproject,
    },

    {
      title: "Calculator App",
      description:
        "A simple and elegant calculator built using React, featuring keyboard input support and responsive layout.",
      image: "bi-calculator-fill",
      technologies: ["React", "Bootstrap", "JavaScript"],
      color: "primary",
      features: [
        "Keyboard Input",
        "Responsive UI",
        "Smooth Animations",
        "Clear Display",
      ],
      link: "https://react-calculator-theta-woad.vercel.app/",
      // ✅ Added screenshot only for this project
      screenshot: calculatorimg,
    },

    {
      title: "Portfolio Website",
      description:
        "A modern, fully responsive personal portfolio built with React, Bootstrap, and smooth scrolling navigation. Features interactive sections and beautiful animations.",
      image: "bi-window-desktop",
      technologies: ["React", "Bootstrap", "TypeScript", "Vite"],
      color: "info",
      features: [
        "Responsive Design",
        "Smooth Scrolling",
        "Interactive UI",
        "Modern Animations",
      ],
    },
    {
      title: "E-Commerce Dashboard",
      description:
        "Interactive admin dashboard for managing products, orders, and customers. Built with React and integrated with RESTful APIs for real-time data management.",
      image: "bi-cart-check-fill",
      technologies: ["React", "Bootstrap", "REST APIs", "Chart.js"],
      color: "success",
      features: [
        "Real-time Updates",
        "Data Visualization",
        "CRUD Operations",
        "User Management",
      ],
    },
    {
      title: "Task Management App",
      description:
        "A productivity application for managing daily tasks and projects. Features drag-and-drop functionality, priority levels, and deadline tracking.",
      image: "bi-list-check",
      technologies: ["React", "LocalStorage", "Drag & Drop", "Bootstrap"],
      color: "danger",
      features: [
        "Task Organization",
        "Drag & Drop",
        "Priority Levels",
        "Deadline Alerts",
      ],
    },
    {
      title: "Recipe Finder",
      description:
        "A culinary application that helps users discover new recipes based on available ingredients. Features filtering, favorites, and nutritional information.",
      image: "bi-book-fill",
      technologies: ["React", "API Integration", "CSS3", "LocalStorage"],
      color: "primary",
      features: [
        "Recipe Search",
        "Ingredient Filter",
        "Save Favorites",
        "Nutrition Info",
      ],
    },
    {
      title: "Fitness Tracker",
      description:
        "Personal fitness tracking application with workout logging, progress charts, and goal setting. Helps users maintain their fitness journey.",
      image: "bi-heart-pulse-fill",
      technologies: ["React", "Chart.js", "Bootstrap", "LocalStorage"],
      color: "secondary",
      features: [
        "Workout Logging",
        "Progress Charts",
        "Goal Setting",
        "Stats Dashboard",
      ],
    },
  ];

  // Group projects into slides of 2
  const projectsPerSlide = 2;
  const totalSlides = Math.ceil(projects.length / projectsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const getCurrentProjects = () => {
    const start = currentSlide * projectsPerSlide;
    return projects.slice(start, start + projectsPerSlide);
  };

  return (
    <section
      id="projects"
      className="min-vh-100 d-flex align-items-center bg-dark-purple py-5"
    >
      <Container className="py-5">
        <div className="text-center mb-5 animate-fadeIn">
          <h2 className="display-4 fw-bold text-white mb-3">My Projects</h2>
          <div className="underline-accent mx-auto mb-4"></div>
          <p className="text-info fs-5">Recent work and accomplishments</p>
        </div>

        <div className="position-relative">
          <Row className="g-4 justify-content-center">
            {getCurrentProjects().map((project, index) => (
              <Col key={currentSlide * projectsPerSlide + index} md={6} lg={6}>
                <Card
                  className="project-card h-100 border-0 hover-zoom animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Card.Body className="p-4">
                    <div className="text-center mb-3">
                      <div
                        className={`project-icon bg-${project.color} bg-opacity-25 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto`}
                        style={{
                          width: "80px",
                          height: "80px",
                          minWidth: "80px",
                          minHeight: "80px",
                        }}
                      >
                        <i
                          className={`${project.image} text-${project.color}`}
                          style={{ fontSize: "2.5rem" }}
                        ></i>
                      </div>
                    </div>

                    {/* ✅ Only Weather and Calculator show screenshots */}
                    {project.screenshot && (
  <div className="text-center mb-3">
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src={project.screenshot}
        alt={`${project.title} screenshot`}
        className="img-fluid rounded shadow-sm"
        style={{
          maxHeight: "200px",
          objectFit: "cover",
          width: "100%",
          transition: "transform 0.2s ease",
          cursor: "pointer",
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      />
    </a>
  </div>
)}

                    <Card.Title className="text-white mb-3 text-center">
                      {project.title}
                    </Card.Title>

                    <Card.Text className="text-muted mb-3 lh-lg">
                      {project.description}
                    </Card.Text>

                    <div className="mb-3">
                      <h6 className="text-info mb-2">Key Features:</h6>
                      <ul className="list-unstyled small">
                        {project.features.map((feature, i) => (
                          <li key={i} className="text-muted mb-1">
                            <i className="bi bi-check-circle-fill text-success me-2"></i>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="d-flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} bg={project.color} className="px-3 py-2">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Navigation buttons */}
          <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
            <div className="d-flex align-items-center gap-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`rounded-circle border-0 ${
                    currentSlide === index ? "bg-info" : "bg-secondary"
                  }`}
                  style={{ width: "10px", height: "10px", padding: 0 }}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-circle"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProjectsSection;
