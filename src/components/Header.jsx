import { Navbar, Container, Nav } from "react-bootstrap";

const Header = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <Navbar expand="lg" className="bg-purple fixed-top shadow">
      <Container>
        <Navbar.Brand 
          onClick={() => scrollToSection("hero")} 
          className="text-white fw-bold fs-3"
          style={{ cursor: "pointer" }}
        >
          PortFolio
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="bg-light" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-4">
            <Nav.Link
              onClick={() => scrollToSection("about")}
              className="text-white fw-semibold fs-5 hover-zoom link-fade-underline"
            >
              About Me
            </Nav.Link>
            <Nav.Link
              onClick={() => scrollToSection("skills")}
              className="text-white fw-semibold fs-5 hover-zoom link-fade-underline"
            >
              Skills
            </Nav.Link>
            <Nav.Link
              onClick={() => scrollToSection("projects")}
              className="text-white fw-semibold fs-5 hover-zoom link-fade-underline"
            >
              Projects
            </Nav.Link>
            <Nav.Link
              onClick={() => scrollToSection("connect")}
              className="text-white fw-semibold fs-5 hover-zoom link-fade-underline"
            >
              Connect Me
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
