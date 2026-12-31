import React from 'react';
import './TabBar.css';

const TabBar = ({ process, setProcess }) => {
  const goToStep = (step) => {
    if (!setProcess || process.payment) return;
    if (step === 1) {
      setProcess({ reviewHouse: false, whoComing: false, payment: false });
    } else if (step === 2 && process.reviewHouse) {
      setProcess({ reviewHouse: true, whoComing: false, payment: false });
    }
  };

  return (
    <div className="tab_bar">
      <div
        className={`active ${!process.payment ? 'clickable' : ''}`}
        onClick={() => goToStep(1)}
      >
        <h5>
          {process.reviewHouse ? (
            <i className="fas fa-check-circle text-success me-1"></i>
          ) : null}
          1. Review house rules
        </h5>
        <i className="fas fa-chevron-right"></i>
      </div>
      <div
        className={`${process.reviewHouse ? 'active' : ''} ${
          process.reviewHouse && !process.payment ? 'clickable' : ''
        }`}
        onClick={() => goToStep(2)}
      >
        <h5>
          {process.whoComing ? (
            <i className="fas fa-check-circle text-success me-1"></i>
          ) : null}
          2. Who&apos;s coming?
        </h5>
        <i className="fas fa-chevron-right"></i>
      </div>
      <div className={process.whoComing ? 'active' : ''}>
        <h5>
          {process.payment ? (
            <i className="fas fa-check-circle text-success me-1"></i>
          ) : null}
          3. Confirm and Pay
        </h5>
      </div>
    </div>
  );
};

export default TabBar;
