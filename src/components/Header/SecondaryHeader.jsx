import React from 'react';
import './SecondaryHeader.css';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import { signOut } from '../../redux/Actions/authenticationActions';
import moment from 'moment';

const SecondaryHeader = ({ loggedInUser, signOut, searchItem }) => {
  const userLabel =
    loggedInUser?.user?.displayName || loggedInUser?.user?.email;

  return (
    <div className="header">
      <Container>
        <Navbar expand="lg">
        <Navbar.Brand as={Link} to="/">
          <h1 className="text-gradiant mb-0">Aircnc</h1>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Link to="/" className="nav_middle_item ms-auto" title="Edit search">
            <strong>{searchItem?.location || 'Dhaka'}</strong>
            <strong>
              <span>{moment(searchItem?.arrival).format('MMM DD')}</span>-
              <span>{moment(searchItem?.departure).format('DD')}</span>
            </strong>
            <b>{searchItem?.guest || 1} Guests</b>
            <i className="fas fa-search text-gradiant"></i>
          </Link>
          <Nav className="ms-auto fw-bold d-flex align-items-center gap-lg-2">
            <Nav.Link as={Link} to="/bookings" className="me-2">
              My Bookings
            </Nav.Link>
            {loggedInUser.authorise ? (
              <>
                <Nav.Link as={Link} to="/bookings" className="me-2">
                  <i className="fas fa-user-circle me-1"></i>
                  {userLabel}
                </Nav.Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="btn-gradiant"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="me-2">
                  Log in
                </Nav.Link>
                <Link to="/login?mode=signup" className="btn-gradiant text-white">
                  Sign up
                </Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
        </Navbar>
      </Container>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    loggedInUser: state.authentication,
    searchItem: state.hotels.searchItem,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    signOut: () => dispatch(signOut()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(SecondaryHeader);
