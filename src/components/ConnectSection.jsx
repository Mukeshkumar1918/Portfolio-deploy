import { Container, Row, Col, Form, Button } from "react-bootstrap";

const ConnectSection = () => {
  const contactMethods = [
    {
      icon: "bi-envelope-fill",
      title: "Email",
      value: "mukeshtechie19@gmail.com",
      link: "mailto:mukeshtechie19@gmail.com",
      color: "info"
    },
    {
      icon: "bi-github",
      title: "GitHub",
      value: "@Mukeshkumar1918",
      link: "https://github.com/Mukeshkumar1918",
      color: "secondary"
    },
    {
      icon: "bi-linkedin",
      title: "LinkedIn",
      value: "Mukesh Kumar P",
      link: "https://www.linkedin.com/in/mukesh-kumar-p-216328311/",
      color: "primary"
    },
    {
      icon: "bi-whatsapp",
      title: "WhatsApp",
      value: "+91 76399 59104",
      link: "https://wa.me/917639959104",
      color: "success"
    }
  ];

  return (
    <section id="connect" className="min-vh-100 d-flex align-items-center bg-purple py-5">
      <Container className="py-5">
        <div className="text-center mb-5 animate-fadeIn">
          <h2 className="display-4 fw-bold text-white mb-3">Connect With Me</h2>
          <div className="underline-accent mx-auto mb-4"></div>
          <p className="text-info fs-5">Let's work together on your next project</p>
        </div>

        <Row className="g-5 mb-5 justify-content-center">
          {contactMethods.map((method, index) => (
            <Col key={index} sm={6} md={4} lg={3}>
              <a 
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : undefined}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-decoration-none"
              >
                <div className={`contact-card p-4 text-center h-100 hover-zoom animate-fadeIn border-${method.color}`} 
                     style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className={`contact-icon bg-${method.color} bg-opacity-25 rounded-circle d-inline-flex align-items-center justify-content-center mb-3`}
                       style={{ width: "70px", height: "70px" }}>
                    <i className={`${method.icon} fs-2 text-${method.color}`}></i>
                  </div>
                  <h5 className="text-white mb-2">{method.title}</h5>
                  <p className="text-muted mb-0 small">{method.value}</p>
                </div>
              </a>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-5 animate-fadeIn">
          <div className="about-card p-4 d-inline-block">
            <h5 className="text-info mb-3">
              <i className="bi bi-clock-fill me-2"></i>
              Available for Opportunities
            </h5>
            <p className="text-muted mb-0">
              I'm currently open to new opportunities, freelance projects, and collaborations.
              <br />
              Feel free to reach out - I typically respond within 24 hours!
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ConnectSection;
