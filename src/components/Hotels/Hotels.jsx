import React, { useEffect, useState } from 'react';
import './Hotels.css';
import { Col, Row } from 'react-bootstrap';
import SecondaryHeader from '../Header/SecondaryHeader';
import Map from '../Map/Map';
import HotelCard from './HotelCard';
import { connect } from 'react-redux';
import { fetchHotels } from '../../redux/Actions/hotelsAction';
import moment from 'moment';

const Hotels = ({ hotels, fetchHotels }) => {
  const [onlyCancelFlex, setOnlyCancelFlex] = useState(false);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const guestCount = hotels.searchItem?.guest || 1;
  const filteredHotels = (hotels.hotels || []).filter((item) => {
    const matchesGuests = !item.guest || item.guest >= guestCount;
    const matchesCancel =
      !onlyCancelFlex ||
      item.feature?.toLowerCase().includes('cancellation');
    return matchesGuests && matchesCancel;
  });

  const displayHotels =
    filteredHotels.length > 0 || onlyCancelFlex
      ? filteredHotels
      : hotels.hotels || [];

  return (
    <div className="hotels container">
      <SecondaryHeader />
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
                onClick={() => setOnlyCancelFlex(!onlyCancelFlex)}
                style={
                  onlyCancelFlex
                    ? { borderColor: '#2bde8c', fontWeight: 600 }
                    : undefined
                }
              >
                Cancellation flexibility
              </button>
              <button type="button">Type of place</button>
              <button type="button">Price</button>
              <button type="button">Instant Book</button>
              <button type="button">More Filters</button>
            </div>
          </div>
          {hotels.loading ? (
            <img
              src="https://i.pinimg.com/originals/b8/c8/d8/b8c8d8b7f26bfd7e065f6fc82a4cc13e.gif"
              alt="Loading hotels"
              height="200"
            />
          ) : (
            <HotelCard hotelData={displayHotels} searchItem={hotels.searchItem} />
          )}
        </Col>
        <Col sm={12} md={6}>
          <Map />
        </Col>
      </Row>
    </div>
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
