import React, { useState } from 'react';
import './Payment.css';
import { Alert } from 'react-bootstrap';

const Payment = ({ onConfirmPayment, onBack, loading, error }) => {
  const [value, setValue] = useState('credit');

  return (
    <div className="payment order_step_card">
      <h3 className="fw-bold mb-3">Confirm and pay</h3>
      {error && (
        <Alert variant="danger" className="py-2 small">
          {error}
        </Alert>
      )}
      <div
        className={`payment_area ${value === 'credit' ? 'selected' : ''}`}
        onClick={() => setValue('credit')}
      >
        <div className="payment_credit_header">
          <label className="payment_radio_label">
            <input
              type="radio"
              name="payment-method"
              value="credit"
              checked={value === 'credit'}
              onChange={() => setValue('credit')}
            />
            <span>Credit or Debit Card</span>
          </label>
          <div className="payment_credit_header_img">
            <img
              src="https://pngimg.com/uploads/mastercard/mastercard_PNG23.png"
              alt="mastercard"
            />
            <img
              src="https://pngimg.com/uploads/visa/visa_PNG3.png"
              alt="visa"
            />
            <img
              src="https://png.pngitem.com/pimgs/s/654-6543054_logo-american-express-icon-png-transparent-png.png"
              alt="american express"
            />
          </div>
        </div>
        <p className="text-secondary small mb-0 ps-4">
          Safe money transfer using your bank account. Visa, Maestro, Discover,
          American Express.
        </p>
      </div>

      <div
        className={`payment_area mt-3 mb-4 ${value === 'paypal' ? 'selected' : ''}`}
        onClick={() => setValue('paypal')}
      >
        <div className="payment_credit_header">
          <label className="payment_radio_label">
            <input
              type="radio"
              name="payment-method"
              value="paypal"
              checked={value === 'paypal'}
              onChange={() => setValue('paypal')}
            />
            <span>PayPal</span>
          </label>
          <div className="payment_credit_header_img">
            <img
              src="https://download.logo.wine/logo/PayPal/PayPal-Logo.wine.png"
              alt="paypal"
              style={{ height: '38px' }}
            />
          </div>
        </div>
        <p className="text-secondary small mb-0 ps-4">
          You will be redirected to PayPal to complete your purchase securely.
        </p>
      </div>

      <div className="d-flex justify-content-between align-items-center">
        <button
          type="button"
          disabled={loading}
          className="btn-outline"
          onClick={onBack}
        >
          Back
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={onConfirmPayment}
          className="btn-gradiant"
        >
          {loading ? 'Processing...' : 'Continue to pay'}
        </button>
      </div>
    </div>
  );
};

export default Payment;
