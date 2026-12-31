import React, { useCallback, useEffect, useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import moment from 'moment';
import Header from '../Header/Header';
import './Bookings.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Bookings = ({ user }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [bookingToCancel, setBookingToCancel] = useState(null);

  const fetchBookings = useCallback(async () => {
    if (!user?.email) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `${API_URL}/api/booking?email=${encodeURIComponent(user.email)}`
      );
      if (!res.ok) {
        throw new Error('Failed to load bookings');
      }
      const data = await res.json();
      setBookings(data.data || []);
    } catch (err) {
      setError(err.message || 'Could not load your bookings');
    } finally {
      setLoading(false);
    }
  }, [user?.email]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleConfirmCancel = async () => {
    if (!bookingToCancel) return;
    const bookingId = bookingToCancel._id;
    setDeletingId(bookingId);
    try {
      const res = await fetch(`${API_URL}/api/booking/${bookingId}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error('Failed to cancel booking');
      }
      setBookings((prev) => prev.filter((item) => item._id !== bookingId));
      setBookingToCancel(null);
    } catch (err) {
      setError(err.message || 'Could not cancel booking');
      setBookingToCancel(null);
    } finally {
      setDeletingId('');
    }
  };

  return (
    <div className="bookings_page">
      <div className="container">
        <Header />
      </div>
      <Container className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold mb-1">My Bookings</h3>
            <p className="text-secondary mb-0">
              Reservations for {user?.displayName || user?.email}
            </p>
          </div>
          <Link to="/hotel" className="btn-outline">
            Explore Stays
          </Link>
        </div>

        {loading ? (
          <Row className="g-3">
            {[1, 2, 3].map((n) => (
              <Col md={4} key={n}>
                <div className="p-3 border rounded-4 bg-white shadow-sm">
                  <div className="skeleton-card" style={{ height: '20px', width: '40%' }} />
                  <div className="skeleton-card mt-3" style={{ height: '22px', width: '80%' }} />
                  <div className="skeleton-card mt-2" style={{ height: '14px', width: '65%' }} />
                  <div className="skeleton-card mt-2" style={{ height: '14px', width: '55%' }} />
                </div>
              </Col>
            ))}
          </Row>
        ) : error ? (
          <div className="p-4 border rounded-3 bg-light text-center">
            <p className="text-danger fw-semibold mb-2">{error}</p>
            <button type="button" className="btn-outline" onClick={fetchBookings}>
              Retry
            </button>
          </div>
        ) : bookings.length === 0 ? (
          <div className="p-5 border rounded-4 bg-light text-center">
            <i className="fas fa-suitcase-rolling fa-2x text-gradiant mb-3"></i>
            <h5 className="fw-bold">No bookings yet</h5>
            <p className="text-secondary mb-3">
              When you book a stay on Aircnc, it will appear right here.
            </p>
            <Link to="/hotel" className="btn-gradiant">
              Find a Stay
            </Link>
          </div>
        ) : (
          <Row className="g-3">
            {bookings.map((booking) => (
              <Col md={6} lg={4} key={booking._id}>
                <div className="booking_card">
                  <div>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="booking_badge">
                        <i className="fas fa-check-circle"></i> Confirmed
                      </span>
                      <button
                        type="button"
                        disabled={deletingId === booking._id}
                        onClick={() => setBookingToCancel(booking)}
                        className="btn btn-sm btn-link text-danger text-decoration-none p-0 fw-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                    <h5 className="fw-bold mt-3 mb-1">
                      {booking.hotel?.[0]?.title || 'Reserved Stay'}
                    </h5>
                    <div className="booking_meta">
                      <span>
                        <i className="fas fa-map-marker-alt me-2 text-success"></i>
                        {booking.address}
                      </span>
                      <span>
                        <i className="far fa-calendar-alt me-2 text-success"></i>
                        {booking.arrival
                          ? `${moment(booking.arrival).format('MMM DD')} – ${moment(
                              booking.departure
                            ).format('MMM DD, YYYY')}`
                          : 'Dates not specified'}
                      </span>
                      <span>
                        <i className="fas fa-users me-2 text-success"></i>
                        {booking.guest || 1}{' '}
                        {(booking.guest || 1) === 1 ? 'guest' : 'guests'}
                      </span>
                      {booking.message && (
                        <span className="fst-italic text-secondary">
                          &ldquo;{booking.message}&rdquo;
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="booking_footer">
                    <span className="text-secondary small">Total paid</span>
                    <strong className="fs-5 text-success">
                      ${booking.totalPrice}
                    </strong>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <Modal
        show={Boolean(bookingToCancel)}
        onHide={() => !deletingId && setBookingToCancel(null)}
        centered
      >
        <Modal.Header closeButton={!deletingId}>
          <Modal.Title className="fw-bold fs-5">
            Cancel Reservation?
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-2">
            Are you sure you want to cancel your booking for{' '}
            <strong>
              {bookingToCancel?.hotel?.[0]?.title || 'this stay'}
            </strong>
            ?
          </p>
          {bookingToCancel?.arrival && (
            <p className="text-secondary small mb-0">
              {moment(bookingToCancel.arrival).format('MMM DD')} –{' '}
              {moment(bookingToCancel.departure).format('MMM DD, YYYY')} ·{' '}
              {bookingToCancel.address} ·{' '}
              <strong>${bookingToCancel.totalPrice}</strong>
            </p>
          )}
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0">
          <button
            type="button"
            disabled={Boolean(deletingId)}
            className="btn-outline"
            onClick={() => setBookingToCancel(null)}
          >
            Keep Booking
          </button>
          <button
            type="button"
            disabled={Boolean(deletingId)}
            className="btn btn-danger rounded-pill px-4 fw-semibold"
            onClick={handleConfirmCancel}
          >
            {deletingId ? 'Cancelling...' : 'Yes, Cancel Booking'}
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

const mapStateToProps = (state) => ({
  user: state.authentication.user,
});

export default connect(mapStateToProps)(Bookings);
