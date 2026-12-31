import React from 'react';
import CarouselModule from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { Link } from 'react-router-dom';
import './HomesCard.css';

const Carousel = CarouselModule.default || CarouselModule;

const HomesCard = ({ homes }) => {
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

  if (homes?.loading) {
    return (
      <div className="homes_card_main row g-3">
        {[1, 2, 3].map((n) => (
          <div className="col-12 col-md-4" key={n}>
            <div className="skeleton-card" style={{ height: '160px' }} />
            <div className="skeleton-card mt-2" style={{ height: '16px', width: '75%' }} />
            <div className="skeleton-card mt-1" style={{ height: '14px', width: '50%' }} />
          </div>
        ))}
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
            <Link to="/hotel">
              <img src={homeData.image} alt={homeData.title} />
              <strong>
                {homeData.category} · {homeData.place}
              </strong>
            </Link>
            <h6>{homeData.title}</h6>
            <span>${homeData.price} per night</span>
            <span>
              {Array(Math.ceil(homeData.avgRating || 5))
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

export default HomesCard;
