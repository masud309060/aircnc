import React, { useState } from 'react';
import './Payment.css';
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from '@mui/material';
import { Alert } from 'react-bootstrap';

const Payment = ({ onConfirmPayment, loading, error }) => {
  const [value, setValue] = useState('credit');

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <div className="payment">
      <h5>Payment Section </h5>
      {error && (
        <Alert variant="danger" className="py-2">
          {error}
        </Alert>
      )}
      <div
        className={`payment_area ${value === 'credit' ? 'selected' : ''}`}
        onClick={() => setValue('credit')}
      >
        <div className="payment_credit_header">
          <FormControl component="fieldset">
            <RadioGroup
              aria-label="payment-method"
              name="payment-method"
              value={value}
              onChange={handleChange}
            >
              <FormControlLabel
                value="credit"
                control={<Radio />}
                label="Credit"
              />
            </RadioGroup>
          </FormControl>
          <div className="payment_credit_header_img">
            <img
              src="http://pngimg.com/uploads/mastercard/mastercard_PNG23.png"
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
        <p className="w-75 ms-4 text-secondary">
          Safe money transfer using your bank account. Visa, Maestro, Discover,
          American Express.
        </p>
      </div>
      <div
        className={`payment_area mt-4 mb-4 ${value === 'paypal' ? 'selected' : ''}`}
        onClick={() => setValue('paypal')}
      >
        <div className="payment_credit_header">
          <FormControl component="fieldset">
            <RadioGroup
              aria-label="payment-method"
              name="payment-method"
              value={value}
              onChange={handleChange}
            >
              <FormControlLabel
                value="paypal"
                control={<Radio />}
                label="Paypal"
              />
            </RadioGroup>
          </FormControl>
          <div className="payment_credit_header_img">
            <img
              src="https://download.logo.wine/logo/PayPal/PayPal-Logo.wine.png"
              alt="paypal"
              style={{ height: '60px' }}
            />
          </div>
        </div>
        <p className="w-75 ms-4 text-secondary">
          Safe money transfer using your bank account. Visa, Maestro, Discover,
          American Express.
        </p>
      </div>
      <button
        type="button"
        disabled={loading}
        onClick={onConfirmPayment}
        className="btn-gradiant d-block ms-auto rounded"
      >
        {loading ? 'Processing...' : 'Continue to pay'}
      </button>
    </div>
  );
};

export default Payment;
