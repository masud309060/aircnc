import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site_footer">
      <Container>
        <Row className="g-4">
          <Col lg={4} md={6}>
            <Link to="/">
              <h3 className="text-gradiant mb-2">Aircnc</h3>
            </Link>
            <p className="footer_brand_text mb-0">
              Discover unique homes, verified apartments, and local experiences
              tailored for every trip.
            </p>
          </Col>

          <Col lg={3} md={6} sm={4}>
            <h6 className="footer_heading">Explore</h6>
            <ul className="footer_links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/hotel">Browse Stays</Link>
              </li>
              <li>
                <Link to="/bookings">My Bookings</Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6} sm={4}>
            <h6 className="footer_heading">Account</h6>
            <ul className="footer_links">
              <li>
                <Link to="/login">Sign in</Link>
              </li>
              <li>
                <Link to="/login?mode=signup">Create account</Link>
              </li>
              <li>
                <Link to="/bookings">Reservations</Link>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={6} sm={4}>
            <h6 className="footer_heading">Hosting &amp; Support</h6>
            <ul className="footer_links">
              <li>
                <Link to="/hotel">Cancellation flexibility</Link>
              </li>
              <li>
                <Link to="/hotel">Host your home</Link>
              </li>
              <li>
                <Link to="/bookings">Booking support</Link>
              </li>
            </ul>
          </Col>
        </Row>

        <div className="footer_bottom">
          <span>
            &copy; {new Date().getFullYear()} Aircnc. All rights reserved.
          </span>
          <div className="footer_socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

