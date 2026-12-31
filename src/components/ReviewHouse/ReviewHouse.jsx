import React from 'react';
import moment from 'moment';
import './ReviewHouse.css';

const ReviewHouse = ({ process, setProcess, searchItem }) => {
  const noteData = [
    {
      _id: 101,
      img: '/images/ic_child_friendly_48px.png',
      title: 'Suitable for children and infants',
    },
    {
      _id: 102,
      img: '/images/ic_pets_48px.png',
      title: 'Pets allowed',
    },
    {
      _id: 103,
      img: '/images/forbidden.png',
      title: 'No parties or events',
    },
    {
      _id: 104,
      img: '/images/ic_smoking_rooms_48px.png',
      title: 'Smoking allowed',
    },
  ];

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

  return (
    <div className="review_house order_step_card">
      <h3>Review house rules</h3>
      <h5>
        {nights} {nights === 1 ? 'night' : 'nights'} in{' '}
        {searchItem?.location || 'Dhaka'}
      </h5>
      <div className="review_house_duration">
        <div className="review_house_duration_card">
          <div className="card_date">
            <span>{moment(searchItem?.arrival).format('MMM')}</span>
            <span>{moment(searchItem?.arrival).format('DD')}</span>
          </div>
          <div>
            <span>{moment(searchItem?.arrival).format('dddd')} check-in</span>
            <span>After 12:00 PM</span>
          </div>
        </div>
        <div className="review_house_duration_card">
          <div className="card_date">
            <span>{moment(searchItem?.departure).format('MMM')}</span>
            <span>{moment(searchItem?.departure).format('DD')}</span>
          </div>
          <div>
            <span>
              {moment(searchItem?.departure).format('dddd')} check-out
            </span>
            <span>Before 11:00 AM</span>
          </div>
        </div>
      </div>
      <p className="text-secondary small mb-3">
        <i className="fas fa-key me-2 text-success"></i>
        Self check-in with building staff
      </p>
      <hr className="my-3" />
      <h5 className="fw-bold mb-1">Things to keep in mind</h5>
      <div className="review_house_note">
        {noteData.map((item) => (
          <div key={item._id}>
            <img src={item.img} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 d-flex justify-content-end">
        <button
          type="button"
          className="btn-gradiant"
          onClick={() => setProcess({ ...process, reviewHouse: true })}
        >
          Agree and continue
        </button>
      </div>
    </div>
  );
};

export default ReviewHouse;
