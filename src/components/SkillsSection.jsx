import { Container, Row, Col, ProgressBar } from "react-bootstrap";

const SkillsSection = () => {
  const technicalSkills = [
    { name: "React.js", level: 90, icon: "bi-filetype-jsx" },
    { name: "JavaScript", level: 85, icon: "bi-filetype-js" },
    { name: "HTML5 & CSS3", level: 95, icon: "bi-filetype-html" },
    { name: "TypeScript", level: 80, icon: "bi-filetype-tsx" },
    { name: "Bootstrap", level: 90, icon: "bi-bootstrap-fill" },
    { name: "Tailwind CSS", level: 85, icon: "bi-palette-fill" },
  ];

  const tools = [
    { name: "GitHub", icon: "bi-github" },
    { name: "VS Code", icon: "bi-code-square" },
    { name: "Vercel", icon: "bi-globe" },
    { name: "Chrome DevTools", icon: "bi-browser-chrome" },
    { name: "Excel", icon: "bi-file-earmark-excel" },
    { name: "Word", icon: "bi-file-earmark-word" },
  ];

  const softSkills = [
    { name: "Problem Solving", icon: "bi-puzzle-fill" },
    { name: "Team Collaboration", icon: "bi-people-fill" },
    { name: "Quick Learner", icon: "bi-lightbulb-fill" },
    { name: "Attention to Detail", icon: "bi-eye-fill" },
  ];

  return (
    <section id="skills" className="min-vh-100 d-flex align-items-center bg-purple py-5">
      <Container className="py-5">
        <div className="text-center mb-5 animate-fadeIn">
          <h2 className="display-4 fw-bold text-white mb-3">Technical Skills</h2>
          <div className="underline-accent mx-auto mb-4"></div>
          <p className="text-info fs-5">Technologies and tools I work with</p>
        </div>

        <Row className="g-4 mb-5">
          <Col lg={6}>
            <div className="skill-card p-4 h-100">
              <h3 className="text-info mb-4">
                <i className="bi bi-code-slash me-2"></i>
                Frontend Technologies
              </h3>
              {technicalSkills.map((skill, index) => (
                <div key={index} className="mb-4 animate-fadeIn" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="text-white">
                      <i className={`${skill.icon} me-2`}></i>
                      {skill.name}
                    </span>
                    <span className="text-info fw-semibold">{skill.level}%</span>
                  </div>
                  <ProgressBar 
                    now={skill.level} 
                    className="custom-progress"
                    style={{ height: "8px" }}
                  />
                </div>
              ))}
            </div>
          </Col>

          <Col lg={6}>
            <div className="skill-card p-4 mb-4">
              <h3 className="text-info mb-4">
                <i className="bi bi-tools me-2"></i>
                Tools & Platforms
              </h3>
              <Row className="g-3">
                {tools.map((tool, index) => (
                  <Col xs={6} key={index}>
                    <div className="tool-item text-center p-3 hover-zoom animate-fadeIn" style={{ animationDelay: `${index * 0.1}s` }}>
                      <i className={`${tool.icon} fs-1 text-info mb-2 d-block`}></i>
                      <p className="text-white mb-0 small">{tool.name}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>

            <div className="skill-card p-4">
              <h3 className="text-info mb-4">
                <i className="bi bi-star-fill me-2"></i>
                Soft Skills
              </h3>
              <Row className="g-3">
                {softSkills.map((skill, index) => (
                  <Col xs={6} key={index}>
                    <div className="tool-item text-center p-3 hover-zoom animate-fadeIn" style={{ animationDelay: `${index * 0.1}s` }}>
                      <i className={`${skill.icon} fs-1 text-info mb-2 d-block`}></i>
                      <p className="text-white mb-0 small">{skill.name}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>
        </Row>

      </Container>
    </section>
  );
};

export default SkillsSection;
