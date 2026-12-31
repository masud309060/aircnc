import React from 'react';
import CarouselModule from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { hotelsSearchKey } from '../../redux/Actions/hotelsAction';
import './HomesCard.css';

const Carousel = CarouselModule.default || CarouselModule;

const HomesCard = ({ homes, onRetry, searchItem, hotelsSearchKey }) => {
  const navigate = useNavigate();

  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
      partialVisibilityGutter: 40,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
      partialVisibilityGutter: 30,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      partialVisibilityGutter: 30,
    },
  };

  const handleCardClick = (e, homeData) => {
    e.preventDefault();
    hotelsSearchKey({
      ...searchItem,
      location: homeData.place || searchItem?.location || 'Dhaka',
    });
    navigate('/hotel');
  };

  if (homes?.loading) {
    return (
      <div className="homes_card_main row g-3">
        {[1, 2, 3].map((n) => (
          <div className="col-12 col-md-4" key={n}>
            <div className="p-2 border rounded-3 bg-white shadow-sm">
              <div className="skeleton-card" style={{ height: '160px' }} />
              <div className="skeleton-card mt-2" style={{ height: '12px', width: '48%' }} />
              <div className="skeleton-card mt-2" style={{ height: '16px', width: '82%' }} />
              <div className="skeleton-card mt-2" style={{ height: '12px', width: '55%' }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (homes?.error) {
    return (
      <div className="p-3 mb-4 border rounded-3 bg-light d-flex align-items-center justify-content-between">
        <span className="text-secondary small">
          Could not load homes ({homes.error}).
        </span>
        {onRetry && (
          <button type="button" className="btn-outline" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="homes_card_main">
      <Carousel
        additionalTransfrom={0}
        arrows
        autoPlaySpeed={3000}
        centerMode={false}
        className=""
        containerClass="container px-0"
        dotListClass=""
        draggable
        focusOnSelect={false}
        infinite={false}
        itemClass=""
        keyBoardControl
        minimumTouchDrag={80}
        renderButtonGroupOutside={false}
        renderDotsOutside={false}
        responsive={responsive}
        showDots={false}
        sliderClass=""
        slidesToSlide={1}
        swipeable
      >
        {(homes?.homes || []).map((homeData) => (
          <div className="homes_card" key={homeData._id}>
            <a href="/hotel" onClick={(e) => handleCardClick(e, homeData)}>
              <img src={homeData.image} alt={homeData.title} />
              <strong>
                {homeData.category} · {homeData.place}
              </strong>
            </a>
            <h6>{homeData.title}</h6>
            <span>${homeData.price} per night</span>
            <span>
              {Array(Math.max(1, Math.ceil(homeData.avgRating || 5)))
                .fill()
                .map((_, i) => (
                  <i
                    key={i}
                    style={{ color: '#079992', marginRight: '2px' }}
                    className="fas fa-star"
                  ></i>
                ))}{' '}
              {homeData.totalRating}
            </span>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

const mapStateToProps = (state) => ({
  searchItem: state.hotels.searchItem,
});

const mapDispatchToProps = (dispatch) => ({
  hotelsSearchKey: (item) => dispatch(hotelsSearchKey(item)),
});

export default connect(mapStateToProps, mapDispatchToProps)(HomesCard);
