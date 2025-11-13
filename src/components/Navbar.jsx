import React from 'react'
import {Navabr, Nav, Container, NavDropdown} from "react-bootstrap";
import {Link} from "react-router-dom";

const navbar =()=> {
  return (
     <Navbar bg="light" expand="lg" className="border">
      <Container>
        <Navbar.Brand as={Link} to="/">Logo</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <NavDropdown title="Choice" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to="/playing">Playing</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/singing">Singing</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/watching-movie">Watching Movie</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/contact">Contact Us</Nav.Link>
            <Nav.Link as={Link} to="/about">About Us</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default navbar