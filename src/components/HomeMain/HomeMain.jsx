import React, { useEffect } from "react";
import Experiences from "../Experiences/Experiences";
import "./HomeMain.css";
import HomesCard from "../HomesCard/HomesCard";
import { connect } from "react-redux";
import { fetchExperiences } from "../../redux/Actions/experiecesAction";
import { fetchHomes } from "../../redux/Actions/homesAction";

const HomeMain = ({
  experiences,
  homes,
  fetchExperiences,
  fetchHomes,
}) => {
  useEffect(() => {
    fetchExperiences();
    fetchHomes();
  }, [fetchExperiences, fetchHomes]);

  return (
    <div className="home_main">
      <h4>Experiences</h4>
      <Experiences experiences={experiences} onRetry={fetchExperiences} />
      <h4>Homes</h4>
      <HomesCard homes={homes} onRetry={fetchHomes} />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    experiences: state.experiences,
    homes: state.homes,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    fetchExperiences: () => dispatch(fetchExperiences()),
    fetchHomes: () => dispatch(fetchHomes()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeMain);
