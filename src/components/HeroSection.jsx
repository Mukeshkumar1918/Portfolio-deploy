import { Container, Row, Col, Button } from "react-bootstrap";
import profilePhoto from "@/assets/profile-photo.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="min-vh-100 d-flex align-items-center bg-purple pt-5">
      <Container className="pt-5">
        <Row className="align-items-center g-5">
          <Col md={6} className="animate-fadeIn">
            <div className="text-white">
              <p className="text-muted fs-5 mb-2">Hello, It's Me</p>
              <h1 className="display-3 fw-bold mb-3">
                Mukeshkumar Parasuraman
              </h1>
              <h2 className="fs-2 mb-4">
                And I'm a <span className="text-success fw-bold">Front-End Developer</span>
              </h2>

              <p className="text-muted fs-6 mb-4 lh-lg">
                Hi, I'm Mukeshkumar Parasuraman, a passionate Front-End Developer with a strong
                interest in creating clean, responsive, and user-friendly web applications.
                I turning ideas into interactive experiences using React, Bootstrap, and modern
                web technologies.
              </p>

              <div className="d-flex gap-3 gap-md-4 mb-4 flex-wrap">
                <a
                  href="https://github.com/Mukeshkumar1918"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover-glow"
                >
                  <i className="bi bi-github fs-2"></i>
                </a>
                <a
                  href="mailto:mukeshtechie19@gmail.com"
                  className="text-white hover-glow"
                >
                  <i className="bi bi-envelope fs-2"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/mukesh-kumar-p-216328311/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover-glow"
                >
                  <i className="bi bi-linkedin fs-2"></i>
                </a>
                <a
                  href="https://wa.me/917639959104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover-glow"
                >
                  <i className="bi bi-whatsapp fs-2"></i>
                </a>
              </div>

              <div>
                <a
                  href="/MUKESHKUMAR_P.pdf"
                  download
                  className="btn btn-info btn-lg fw-semibold hover-zoom px-4"
                >
                  <i className="bi bi-download me-2"></i>
                  Download CV
                </a>
              </div>
            </div>
          </Col>

          <Col md={6} className="text-center animate-fadeIn">
            <div className="position-relative d-inline-block">
              <div className="position-absolute top-0 start-0 w-100 h-100 bg-info opacity-25 rounded-circle blur"></div>
              <img
                src={profilePhoto}
                alt="Mukeshkumar Parasuraman"
                className="img-fluid rounded-circle shadow-lg position-relative hover-zoom"
                style={{ maxWidth: "450px", width: "100%" }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;
