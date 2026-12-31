import React from 'react';
import { Link } from 'react-router-dom';
import './Success.css';

const Success = () => {
  return (
    <div className="success">
      <div className="success_card">
        <div className="success_icon_wrap">
          <i className="fas fa-check"></i>
        </div>
        <h3>Booking Confirmed!</h3>
        <p className="text-secondary mb-4">
          Your hotel reservation has been saved successfully. Thank you for
          staying with <span className="text-gradiant">Aircnc</span>.
        </p>
        <div className="success_actions">
          <Link to="/" className="btn-gradiant">
            <i className="fas fa-home me-2"></i>Back to Home
          </Link>
          <Link to="/bookings" className="btn-outline">
            <i className="fas fa-suitcase me-2"></i>View My Bookings
          </Link>
          <Link to="/hotel" className="btn-outline">
            <i className="fas fa-search me-2"></i>Browse More Stays
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
