import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFilm } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row className="g-3">
          <Col xs={12} md={4}>
            <h5 className="fw-bold d-flex align-items-center gap-2">
             
              <FaFilm />
              <span>Nhac Tuan Anh Cinema</span>
            </h5>
            <p className="small text-secondary mb-0">
              Online movie ticket booking system.
            </p>
          </Col>
          <Col xs={12} md={4}>
            <h6 className="fw-bold">Student Info</h6>
            <p className="small mb-1">Student Name: Nhac Tuan Anh</p>
            <p className="small mb-1">Student Id: HE194418</p>
            <p className="small mb-1">Class Name: FER202</p>
            <p className="small mb-0">Email Address: banhbaonhone@gmail.com</p>
          </Col>
          <Col xs={12} md={4}>
            <h6 className="fw-bold">Contact Information</h6>
            <p className="small mb-1">Address: Hoa Lac Hi-Tech Park, Hanoi</p>
            <p className="small mb-1">Phone: 1900 1234</p>
            <p className="small mb-0">Email: support@cinematicket.vn</p>
          </Col>
        </Row>
        <hr className="border-secondary my-3" />
        <p className="text-center small text-secondary mb-0">
          &copy; {new Date().getFullYear()} <FaFilm /> Nhac Tuan Anh Cinema. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
