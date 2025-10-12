import { Container, Row, Col } from "react-bootstrap";

const AboutSection = () => {
  return (
    <section id="about" className="min-vh-100 d-flex align-items-center bg-dark-purple py-5">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="text-center mb-5 animate-fadeIn">
              <h2 className="display-4 fw-bold text-white mb-3">About Me</h2>
              <div className="underline-accent mx-auto mb-4"></div>
              <p className="text-info fs-5">Passionate Developer | Creative Problem Solver | Tech Enthusiast</p>
            </div>

            <Row className="g-4">
              <Col md={6} className="animate-fadeIn">
                <div className="about-card p-4 h-100">
                  <div className="mb-3">
                    <i className="bi bi-lightbulb text-info fs-1"></i>
                  </div>
                  <h3 className="text-white mb-3">What I Do</h3>
                  <p className="text-muted lh-lg">
                    I specialize in building modern web applications using React, JavaScript, and responsive 
                    frameworks. From concept to deployment, I focus on creating seamless user experiences 
                    that blend functionality with aesthetic appeal.
                  </p>
                </div>
              </Col>

              <Col md={6} className="animate-fadeIn">
                <div className="about-card p-4 h-100">
                  <div className="mb-3">
                    <i className="bi bi-graph-up-arrow text-info fs-1"></i>
                  </div>
                  <h3 className="text-white mb-3">My Goals</h3>
                  <p className="text-muted lh-lg">
                    Continuously expanding my skill set and staying at the forefront of web development trends. 
                    I'm committed to delivering high-quality work that exceeds expectations and creates 
                    lasting impact for users and businesses alike.
                  </p>
                </div>
              </Col>
            </Row>

            <div className="text-center mt-5 animate-fadeIn">
              <div className="about-card p-4">
                <h4 className="text-info mb-3">Education & Background</h4>
                <p className="text-muted mb-3">
                  <i className="bi bi-mortarboard-fill text-info me-2"></i>
                  <strong>IFET College of Engineering</strong> - Completed with 75% (No Backlogs)
                </p>
                <p className="text-muted mb-2">
                  <i className="bi bi-award-fill text-info me-2"></i>
                  <strong>Subramania Bharathi Hr Sec School</strong>
                </p>
                <p className="text-muted mb-1 ms-4">
                  <i className="bi bi-check-circle text-success me-2"></i>
                  12th Standard - 81%
                </p>
                <p className="text-muted mb-0 ms-4">
                  <i className="bi bi-check-circle text-success me-2"></i>
                  10th Standard - 79%
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutSection;
