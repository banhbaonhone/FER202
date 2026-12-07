import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { FaFilm } from 'react-icons/fa';

function Header({ totalTickets = 0 }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container className="position-relative">
        <Navbar.Brand href="#home" className="d-flex align-items-center gap-2 fw-bold">
          
          <FaFilm />
          <span>Nhac Tuan Anh Cinema</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="navbar-center-nav">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#movies">Movie</Nav.Link>
            <Nav.Link href="#now-showing">Now Showing</Nav.Link>
            <Nav.Link href="#my-ticket">
              My ticket <Badge bg="primary">{totalTickets}</Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
