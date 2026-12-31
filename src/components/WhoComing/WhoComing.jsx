import React from 'react';
import './WhoComing.css';

const WhoComing = ({ process, setProcess, message, setMessage, user }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    setProcess({ ...process, whoComing: true });
  };

  return (
    <div className="who_coming_page">
      <h5>Traveling for work? </h5>
      <div className="who_coming_page_info">
        <div>
          <p>Say hello to your host</p>
          <p>Let Rowdra know a little about yourself and why you&apos;re coming.</p>
        </div>
        <div>
          <img
            className="user_photo"
            src={
              user?.photoURL ||
              '/images/47498481-a-portrait-of-a-men-in-studio-gray-background.jpg'
            }
            alt={user?.displayName || 'User'}
          />
          <p>{user?.displayName || user?.email || 'Guest'}</p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <textarea
          onChange={(e) => setMessage(e.target.value)}
          value={message}
          className="w-100 p-2"
          name="message"
          id="message"
          rows="8"
          placeholder="Hello Rowdra! Can't wait to spend a few nights in your home."
        />
        <button type="submit" className="btn-gradiant rounded mt-3">
          Continue
        </button>
      </form>
    </div>
  );
};

export default WhoComing;
