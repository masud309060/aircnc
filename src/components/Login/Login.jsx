import React, { useEffect, useState } from 'react';
import './Login.css';
import { Alert, Col, Container, Form, Row } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { connect } from 'react-redux';
import {
  signInWithEmailAndPassword,
  signUpnWithEmailAndPassword,
  singInWithGoogle,
} from '../../redux/Actions/authenticationActions';

const Login = ({
  loggedInUser,
  singInWithGoogle,
  signUpnWithEmailAndPassword,
  signInWithEmailAndPassword,
}) => {
  const [newUser, setNewUser] = useState(true);
  const [input, setInput] = useState({
    name: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const location = useLocation();
  const { from } = location.state || { from: { pathname: '/' } };

  useEffect(() => {
    if (loggedInUser.authorise) {
      navigate(from, { replace: true });
    }
  }, [loggedInUser.authorise, navigate, from]);

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newUser && input.name && input.email && input.password) {
      signUpnWithEmailAndPassword(input.name, input.email, input.password);
    } else if (!newUser && input.email && input.password) {
      signInWithEmailAndPassword(input.email, input.password);
    }
  };

  const googleSignIn = () => {
    singInWithGoogle();
  };

  const errorMessage =
    typeof loggedInUser.error === 'string'
      ? loggedInUser.error
      : loggedInUser.error?.message;

  return (
    <Container className="py-4">
      <Link to="/">
        <h1 className="text-gradiant text-center mt-2 mb-3">Aircnc</h1>
      </Link>
      <Row>
        <Col md={5} lg={4} className="mx-auto">
          <Form className="login_area" onSubmit={handleSubmit}>
            <h3 className="mb-3 fw-bold">
              {newUser ? 'Sign up' : 'Sign in'}
            </h3>
            {errorMessage && (
              <Alert variant="danger" className="py-2">
                {errorMessage}
              </Alert>
            )}
            {newUser && (
              <Form.Group controlId="formBasicName" className="mb-3">
                <Form.Label>Name: </Form.Label>
                <Form.Control
                  onChange={handleChange}
                  value={input.name}
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </Form.Group>
            )}

            <Form.Group controlId="formBasicEmail" className="mb-3">
              <Form.Label>Email address: </Form.Label>
              <Form.Control
                onChange={handleChange}
                value={input.email}
                name="email"
                type="email"
                placeholder="Enter email"
                required
              />
            </Form.Group>

            <Form.Group controlId="formBasicPassword" className="mb-3">
              <Form.Label>Password: </Form.Label>
              <Form.Control
                onChange={handleChange}
                value={input.password}
                name="password"
                type="password"
                placeholder="Password"
                required
              />
            </Form.Group>
            <button type="submit" className="btn-gradiant w-100 mt-2">
              Submit
            </button>
            <div className="text-end mt-2">
              <small>
                {newUser ? 'Already have an account? ' : 'Create an account. '}
              </small>
              <b
                onClick={() => setNewUser(!newUser)}
                className="login_option_change"
              >
                {newUser ? 'Sign in' : 'Sign up'}
              </b>
            </div>
          </Form>
        </Col>
      </Row>
      <Row>
        <Col md={5} lg={4} className="mx-auto">
          <div className="sign_in_with_google mt-3" onClick={googleSignIn}>
            <i className="fab fa-google"></i>
            <span>Sign in With Google</span>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

const mapStateToProps = (state) => {
  return {
    loggedInUser: state.authentication,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    signUpnWithEmailAndPassword: (name, email, password) =>
      dispatch(signUpnWithEmailAndPassword(name, email, password)),
    signInWithEmailAndPassword: (email, password) =>
      dispatch(signInWithEmailAndPassword(email, password)),
    singInWithGoogle: () => dispatch(singInWithGoogle()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);
