import ExperienceItem from "./ExperienceItem";
import CarouselModule from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const Carousel = CarouselModule.default || CarouselModule;

const Experiences = ({ experiences, onRetry }) => {
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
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

  if (experiences?.loading) {
    if (experiences?.error) {
    return (
      <div className="p-3 mb-4 border rounded-3 bg-light d-flex align-items-center justify-content-between">
        <span className="text-secondary small">
          Could not load experiences ({experiences.error}).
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
      <div className="experiences row g-3">
        {[1, 2, 3, 4].map((n) => (
          <div className="col-6 col-md-3" key={n}>
            <div className="p-2 border rounded-3 bg-white shadow-sm">
              <div className="skeleton-card" style={{ height: "130px" }} />
              <div className="skeleton-card mt-2" style={{ height: "12px", width: "45%" }} />
              <div className="skeleton-card mt-2" style={{ height: "16px", width: "85%" }} />
              <div className="skeleton-card mt-2" style={{ height: "12px", width: "60%" }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (experiences?.error) {
    return (
      <div className="p-3 mb-4 border rounded-3 bg-light d-flex align-items-center justify-content-between">
        <span className="text-secondary small">
          Could not load experiences ({experiences.error}).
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
    <div className="experiences">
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
        {(experiences?.experiences || []).map((experience) => (
          <ExperienceItem experience={experience} key={experience._id} />
        ))}
      </Carousel>
    </div>
  );
};

export default Experiences;
