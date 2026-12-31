import React from 'react';
import { connect } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ loggedInUser, children }) => {
  const location = useLocation();

  return loggedInUser.authorise ? (
    children
  ) : (
    <Navigate
      to="/login"
      state={{ from: location }}
      replace
    />
  );
};

const mapStateToProps = state => {
  return {
    loggedInUser: state.authentication
  }
}

export default connect(mapStateToProps)(PrivateRoute);
