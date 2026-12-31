import React, { useEffect, useState } from 'react';
import './Login.css';
import { Alert, Col, Container, Form, Row } from 'react-bootstrap';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { connect } from 'react-redux';
import {
  clearAuthError,
  signInWithEmailAndPassword,
  signUpnWithEmailAndPassword,
  singInWithGoogle,
} from '../../redux/Actions/authenticationActions';

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const Login = ({
  loggedInUser,
  singInWithGoogle,
  signUpnWithEmailAndPassword,
  signInWithEmailAndPassword,
  clearAuthError,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const newUser = searchParams.get('mode') === 'signup';
  const [showPassword, setShowPassword] = useState(false);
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

  const switchMode = (isSignUp) => {
    setSearchParams(
      { mode: isSignUp ? 'signup' : 'signin' },
      { replace: true }
    );
    clearAuthError();
  };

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

  const errorMessage =
    typeof loggedInUser.error === 'string'
      ? loggedInUser.error
      : loggedInUser.error?.message;

  const isLoading = loggedInUser.loading;

  return (
    <Container className="login_page py-5">
      <div className="text-center mb-4">
        <Link to="/">
          <h1 className="text-gradiant mb-1">Aircnc</h1>
        </Link>
        <p className="text-secondary small mb-0">
          {newUser
            ? 'Create an account to book unique stays'
            : 'Welcome back! Sign in to continue'}
        </p>
      </div>

      <Row>
        <Col sm={10} md={6} lg={5} xl={4} className="mx-auto">
          <div className="login_area">
            <div className="auth_tabs mb-4">
              <button
                type="button"
                className={!newUser ? 'active' : ''}
                onClick={() => switchMode(false)}
              >
                Sign in
              </button>
              <button
                type="button"
                className={newUser ? 'active' : ''}
                onClick={() => switchMode(true)}
              >
                Sign up
              </button>
            </div>

            {errorMessage && (
              <Alert variant="danger" className="py-2 small">
                {errorMessage}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              {newUser && (
                <Form.Group controlId="formBasicName" className="mb-3">
                  <Form.Label className="auth_label">Full Name</Form.Label>
                  <Form.Control
                    onChange={handleChange}
                    value={input.name}
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    className="auth_input"
                    required
                  />
                </Form.Group>
              )}

              <Form.Group controlId="formBasicEmail" className="mb-3">
                <Form.Label className="auth_label">Email Address</Form.Label>
                <Form.Control
                  onChange={handleChange}
                  value={input.email}
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="auth_input"
                  required
                />
              </Form.Group>

              <Form.Group controlId="formBasicPassword" className="mb-3">
                <Form.Label className="auth_label">Password</Form.Label>
                <div className="auth_password_wrap">
                  <Form.Control
                    onChange={handleChange}
                    value={input.password}
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={
                      newUser ? 'Minimum 6 characters' : 'Enter your password'
                    }
                    minLength={newUser ? 6 : undefined}
                    className="auth_input pe-5"
                    required
                  />
                  <button
                    type="button"
                    className="auth_eye_btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <i
                      className={`far ${
                        showPassword ? 'fa-eye-slash' : 'fa-eye'
                      }`}
                    ></i>
                  </button>
                </div>
              </Form.Group>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-gradiant w-100 mt-2"
              >
                {isLoading
                  ? newUser
                    ? 'Creating account...'
                    : 'Signing in...'
                  : newUser
                  ? 'Create Account'
                  : 'Sign In'}
              </button>
            </Form>

            <div className="auth_divider my-4">
              <span>or</span>
            </div>

            <button
              type="button"
              disabled={isLoading}
              className="sign_in_with_google w-100"
              onClick={singInWithGoogle}
            >
              <GoogleIcon />
              <span>
                {isLoading ? 'Connecting to Google...' : 'Continue with Google'}
              </span>
            </button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

const mapStateToProps = (state) => ({
  loggedInUser: state.authentication,
});

const mapDispatchToProps = (dispatch) => ({
  signUpnWithEmailAndPassword: (name, email, password) =>
    dispatch(signUpnWithEmailAndPassword(name, email, password)),
  signInWithEmailAndPassword: (email, password) =>
    dispatch(signInWithEmailAndPassword(email, password)),
  singInWithGoogle: () => dispatch(singInWithGoogle()),
  clearAuthError: () => dispatch(clearAuthError()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Login);
