import React from 'react';
import './WhoComing.css';

const WhoComing = ({ process, setProcess, message, setMessage, user }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    setProcess({ ...process, whoComing: true });
  };

  return (
    <div className="who_coming_page order_step_card">
      <h3 className="fw-bold mb-1">Who&apos;s coming?</h3>
      <div className="who_coming_page_info">
        <div>
          <p className="fw-semibold mb-1">Say hello to your host</p>
          <p className="text-secondary small mb-0">
            Let Rowdra know a little about yourself and why you&apos;re coming.
          </p>
        </div>
        <div className="who_coming_user">
          <img
            className="user_photo"
            src={
              user?.photoURL ||
              '/images/47498481-a-portrait-of-a-men-in-studio-gray-background.jpg'
            }
            alt={user?.displayName || 'User'}
          />
          <small className="fw-semibold text-secondary">
            {user?.displayName || user?.email || 'Guest'}
          </small>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <textarea
          onChange={(e) => setMessage(e.target.value)}
          value={message}
          className="who_coming_textarea"
          name="message"
          id="message"
          rows="6"
          placeholder="Hello Rowdra! Can't wait to spend a few nights in your home."
        />
        <div className="mt-4 d-flex justify-content-between align-items-center">
          <button
            type="button"
            className="btn-outline"
            onClick={() => setProcess({ ...process, reviewHouse: false })}
          >
            Back
          </button>
          <button type="submit" className="btn-gradiant">
            Continue
          </button>
        </div>
      </form>
    </div>
  );
};

export default WhoComing;
