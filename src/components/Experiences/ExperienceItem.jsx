import React from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import { hotelsSearchKey } from "../../redux/Actions/hotelsAction";
import "./Experiences.css";

const ExperienceItem = ({ experience, searchItem, hotelsSearchKey }) => {
  const navigate = useNavigate();
  const ratingCount = Math.max(1, Math.ceil(experience.avgRating || 5));

  const handleClick = (e) => {
    e.preventDefault();
    hotelsSearchKey({
      ...searchItem,
      location: experience.place || searchItem?.location || "Dhaka",
    });
    navigate("/hotel");
  };

  return (
    <div className="experience_item">
      <a href="/hotel" onClick={handleClick}>
        <img src={experience.image} alt={experience.title} />
        <strong>
          {experience.category} · {experience.place}
        </strong>
      </a>
      <h6>{experience.title}</h6>
      <span>${experience.pricePerPerson} per person</span>
      <span>
        {Array(ratingCount)
          .fill()
          .map((_, i) => (
            <i
              key={i}
              style={{ color: "#079992", marginRight: "2px" }}
              className="fas fa-star"
            ></i>
          ))}{" "}
        {experience.totalRating}
      </span>
    </div>
  );
};

const mapStateToProps = (state) => ({
  searchItem: state.hotels.searchItem,
});

const mapDispatchToProps = (dispatch) => ({
  hotelsSearchKey: (item) => dispatch(hotelsSearchKey(item)),
});

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceItem);
