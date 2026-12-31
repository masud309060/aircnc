import React, { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { connect } from 'react-redux';
import { Navigate } from 'react-router-dom';
import SecondaryHeader from '../Header/SecondaryHeader';
import Payment from '../Payment/Payment';
import ReserveForm from '../ReserveForm/ReserveForm';
import ReviewHouse from '../ReviewHouse/ReviewHouse';
import Success from '../Success/Success';
import TabBar from '../TabBar/TabBar';
import WhoComing from '../WhoComing/WhoComing';
import './OrderProcess.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const calculateTotal = (hotel, searchItem) => {
  let nights = 1;
  if (searchItem?.arrival && searchItem?.departure) {
    const diff = Math.ceil(
      Math.abs(new Date(searchItem.departure) - new Date(searchItem.arrival)) /
        (1000 * 60 * 60 * 24)
    );
    if (!Number.isNaN(diff) && diff >= 1) {
      nights = diff;
    }
  }
  return (hotel?.pricePerNight || 0) * nights + 10 + 21;
};

const OrderProcess = ({ hotels, authentication }) => {
  const [process, setProcess] = useState({
    reviewHouse: false,
    whoComing: false,
    payment: false,
  });
  const [message, setMessage] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');

  if (!hotels.selectedHotel) {
    return <Navigate to="/hotel" replace />;
  }

  const handleConfirmPayment = async () => {
    setBookingLoading(true);
    setBookingError('');
    try {
      const user = authentication?.user;
      const totalPrice = calculateTotal(hotels.selectedHotel, hotels.searchItem);
      const res = await fetch(`${API_URL}/api/booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: user?.displayName || user?.email || 'Guest',
          email: user?.email || '',
          guest: hotels.searchItem?.guest || 1,
          totalPrice,
          message,
          arrival: hotels.searchItem?.arrival || '',
          departure: hotels.searchItem?.departure || '',
          address: hotels.searchItem?.location || 'Dhaka',
          hotel: [
            {
              _id: String(hotels.selectedHotel._id),
              title: hotels.selectedHotel.title,
            },
          ],
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to save booking');
      }
      setProcess((prev) => ({ ...prev, payment: true }));
    } catch (err) {
      setBookingError(err.message || 'Failed to complete booking');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="order_process_page">
      <Container>
        <SecondaryHeader />
        <TabBar process={process} setProcess={setProcess} />
        <Row className="g-4 align-items-start">
          <Col md={7}>
            {process.reviewHouse && process.whoComing && process.payment ? (
              <Success />
            ) : process.reviewHouse && process.whoComing ? (
              <Payment
                onConfirmPayment={handleConfirmPayment}
                onBack={() =>
                  setProcess((prev) => ({ ...prev, whoComing: false }))
                }
                loading={bookingLoading}
                error={bookingError}
              />
            ) : process.reviewHouse ? (
              <WhoComing
                process={process}
                setProcess={setProcess}
                message={message}
                setMessage={setMessage}
                user={authentication?.user}
              />
            ) : (
              <ReviewHouse
                process={process}
                setProcess={setProcess}
                searchItem={hotels.searchItem}
              />
            )}
          </Col>
          <Col md={5}>
            <div className="order_reserve_sticky">
              <ReserveForm
                match={hotels.selectedHotel}
                searchItem={hotels.searchItem}
                show={false}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    hotels: state.hotels,
    authentication: state.authentication,
  };
};

export default connect(mapStateToProps)(OrderProcess);
