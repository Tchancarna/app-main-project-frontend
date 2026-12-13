import { Nav, Navbar, NavLink } from "react-bootstrap";
import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <Navbar collapseOnSelect expand="sm" variant="dark" className="site-nav">
      <div className="container">
        <Navbar.Brand as={Link} to="/" className="brand">Discoteca ADAD</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="ms-auto">
            <NavLink eventKey="1" as={Link} to="/">Início</NavLink>
            <NavLink eventKey="2" as={Link} to="/events">Discos</NavLink>
            <NavLink eventKey="3" as={Link} to="/users">Utilizadores</NavLink>
          </Nav>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
};

export default Navigation;
