import React, { useEffect, useState } from 'react';
import './Hotels.css';
import { Col, Container, Row } from 'react-bootstrap';
import SecondaryHeader from '../Header/SecondaryHeader';
import Map from '../Map/Map';
import HotelCard from './HotelCard';
import { connect } from 'react-redux';
import { fetchHotels } from '../../redux/Actions/hotelsAction';
import moment from 'moment';

const Hotels = ({ hotels, fetchHotels }) => {
  const [onlyCancelFlex, setOnlyCancelFlex] = useState(false);
  const [priceFilter, setPriceFilter] = useState('all'); // 'all' | 'budget' | 'premium'
  const [sortByRating, setSortByRating] = useState(false);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const guestCount = hotels.searchItem?.guest || 1;
  const allHotels = hotels.hotels || [];

  const hasActiveFilters =
    onlyCancelFlex || priceFilter !== 'all' || sortByRating;

  let displayHotels = allHotels.filter((item) => {
    const matchesGuests = !item.guest || item.guest >= guestCount;
    const matchesCancel =
      !onlyCancelFlex ||
      item.feature?.toLowerCase().includes('cancellation');
    const matchesPrice =
      priceFilter === 'all' ||
      (priceFilter === 'budget' && (item.pricePerNight || 0) <= 35) ||
      (priceFilter === 'premium' && (item.pricePerNight || 0) > 35);
    return matchesGuests && matchesCancel && matchesPrice;
  });

  if (sortByRating) {
    displayHotels = [...displayHotels].sort(
      (a, b) => (b.avgRating || 0) - (a.avgRating || 0)
    );
  }

  const cyclePriceFilter = () => {
    setPriceFilter((prev) =>
      prev === 'all' ? 'budget' : prev === 'budget' ? 'premium' : 'all'
    );
  };

  const resetFilters = () => {
    setOnlyCancelFlex(false);
    setPriceFilter('all');
    setSortByRating(false);
  };

  return (
    <>
      <SecondaryHeader />
      <Container className="hotels">
      <Row>
        <Col sm={12} md={6}>
          <div className="hotels_header">
            <small>
              {displayHotels.length} stays{' '}
              {hotels.searchItem?.arrival && (
                <>
                  <span>
                    {moment(hotels.searchItem.arrival).format('MMM DD')}
                  </span>
                  -
                  <span>
                    {moment(hotels.searchItem.departure).format('DD')}
                  </span>{' '}
                </>
              )}
              ({guestCount} {guestCount === 1 ? 'guest' : 'guests'})
            </small>
            <h5>Stay in {hotels.searchItem?.location || 'Dhaka'}</h5>
            <div className="hotels_feature_btn_block">
              <button
                type="button"
                className={onlyCancelFlex ? 'filter-active' : ''}
                onClick={() => setOnlyCancelFlex(!onlyCancelFlex)}
              >
                Cancellation flexibility
              </button>
              <button
                type="button"
                className={priceFilter !== 'all' ? 'filter-active' : ''}
                onClick={cyclePriceFilter}
              >
                {priceFilter === 'all'
                  ? 'Price'
                  : priceFilter === 'budget'
                  ? 'Price: ≤ $35'
                  : 'Price: > $35'}
              </button>
              <button
                type="button"
                className={sortByRating ? 'filter-active' : ''}
                onClick={() => setSortByRating(!sortByRating)}
              >
                Top rated
              </button>
              {hasActiveFilters && (
                <button type="button" onClick={resetFilters}>
                  Reset filters
                </button>
              )}
            </div>
          </div>
          {hotels.loading ? (
            <div className="mt-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="skeleton-card mb-3"
                  style={{ height: '150px' }}
                />
              ))}
            </div>
          ) : hotels.error ? (
            <div className="p-4 my-3 border rounded-3 text-center bg-light">
              <p className="mb-2 text-danger fw-semibold">
                Failed to load stays: {hotels.error}
              </p>
              <button
                type="button"
                className="btn-outline"
                onClick={fetchHotels}
              >
                Retry
              </button>
            </div>
          ) : displayHotels.length > 0 ? (
            <HotelCard
              hotelData={displayHotels}
              searchItem={hotels.searchItem}
            />
          ) : (
            <div className="p-4 my-3 border rounded-3 text-center bg-light">
              <p className="mb-2 fw-semibold">
                No stays match your current filters.
              </p>
              <button
                type="button"
                className="btn-outline"
                onClick={resetFilters}
              >
                Clear filters
              </button>
            </div>
          )}
        </Col>
        <Col sm={12} md={6}>
          <Map />
        </Col>
      </Row>
      </Container>
    </>
  );
};

const mapStateToProps = (state) => {
  return {
    hotels: state.hotels,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    fetchHotels: () => dispatch(fetchHotels()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Hotels);
