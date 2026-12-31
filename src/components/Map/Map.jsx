import React from "react";
import { connect } from "react-redux";
import "./Map.css";

const Map = ({ searchItem }) => {
  const locationName = searchItem?.location?.trim() || "Dhaka";
  const query =
    searchItem?.latitude && searchItem?.longitude
      ? `${searchItem.latitude},${searchItem.longitude}`
      : locationName;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="map_container">
      <iframe
        title={`Google Map of ${locationName}`}
        src={mapSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    searchItem: state.hotels.searchItem,
  };
};

export default connect(mapStateToProps)(Map);
