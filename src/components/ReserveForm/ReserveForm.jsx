import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ReserveForm.css';

const ReserveForm = ({ match, searchItem, show }) => {
  const navigate = useNavigate();
  const [total, setTotal] = useState(0);
  const [diffDays, setDiffDays] = useState(1);

  useEffect(() => {
    let nights = 1;
    if (searchItem?.arrival && searchItem?.departure) {
      const date1 = new Date(searchItem.arrival);
      const date2 = new Date(searchItem.departure);
      const diffTime = Math.abs(date2 - date1);
      const daysDiff = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (!Number.isNaN(daysDiff) && daysDiff >= 1) {
        nights = daysDiff;
      }
    }
    setDiffDays(nights);
    const pricePerNight = match?.pricePerNight || 0;
    setTotal(pricePerNight * nights + 10 + 21);
  }, [match, searchItem]);

  if (!match) {
    return null;
  }

  return (
    <div className="reserve_form mb-3">
      <div className="reserve_form_reviews">
        {show ? (
          <>
            <h5>${match?.pricePerNight}/Night </h5>
            <span>
              <i
                className="fas fa-star"
                style={{ color: '#079992', marginRight: '.25rem' }}
              ></i>
              {match?.avgRating} ({match?.totalRating} reviews)
            </span>
          </>
        ) : (
          <div className="reverse_form_card">
            <div>
              <h5>{match.title}</h5>
              <span>
                <i
                  className="fas fa-star"
                  style={{ color: '#079992', marginRight: '.25rem' }}
                ></i>
                {match?.avgRating} ({match?.totalRating} reviews)
              </span>
            </div>
            <img src={match.image} alt={match.title} />
          </div>
        )}
      </div>
      <div className="reserve_form_dates">
        <small>Dates</small>
        <div>
          <span>{searchItem?.arrival} </span>
          <i className="fas fa-arrow-right"></i>
          <span>{searchItem?.departure}</span>
        </div>
      </div>
      <div className="reserve_form_dates">
        <small>Guests</small>
        <div>
          <span>{searchItem?.guest || 1} guests </span>
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>
      <div className="reserveForm_total_price">
        <div>
          <span>
            ${match?.pricePerNight} x {diffDays} night{diffDays > 1 ? 's' : ''}
          </span>
          <span>${match?.pricePerNight * diffDays}</span>
        </div>
        <div>
          <span>Cleaning fee</span>
          <span>$10</span>
        </div>
        <div>
          <span>Service fee</span>
          <span>$21</span>
        </div>
        <div>
          <strong>Total</strong>
          <strong>${total}</strong>
        </div>
      </div>
      {show ? (
        <>
          <button
            type="button"
            className="btn-gradiant w-100 rounded"
            onClick={() => navigate('/order-process')}
          >
            Reserve
          </button>
          <div className="text-center text-secondary">
            <small>You won&apos;t be charged yet</small>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default ReserveForm;
