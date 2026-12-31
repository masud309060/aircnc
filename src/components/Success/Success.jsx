import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Success.css';

const Success = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/');
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="success">
      <h3>Your hotel is booked successfully!</h3>
      <h5>Thank you for staying with us</h5>
      <img
        src="https://regionuts.com/img/icons/hand.gif"
        alt="Booking confirmed"
      />
    </div>
  );
};

export default Success;
