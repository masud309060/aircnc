import React, { useEffect, useState } from "react";
import { Avatar } from "@mui/material";
import "./Apartment.css";
import SecondaryHeader from "../Header/SecondaryHeader";
import { Col, Container, Row } from "react-bootstrap";
import ReserveForm from "../ReserveForm/ReserveForm";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchHotels, handleSelectHotel } from "../../redux/Actions/hotelsAction";

const Apartment = ({ hotels, userData, fetchHotels, handleSelectHotel }) => {
  const { hotel_id } = useParams();
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    if (!hotels.hotels || hotels.hotels.length === 0) {
      fetchHotels();
    }
  }, [hotels.hotels, fetchHotels]);

  const match =
    hotels.selectedHotel && String(hotels.selectedHotel._id) === String(hotel_id)
      ? hotels.selectedHotel
      : (hotels.hotels || []).find((h) => String(h._id) === String(hotel_id));

  useEffect(() => {
    if (match && hotels.selectedHotel?._id !== match._id) {
      handleSelectHotel(match);
    }
  }, [match, hotels.selectedHotel, handleSelectHotel]);

  const featureList = [
    {
      id: 1,
      name: "Entire Home",
      image: "/images/home.png",
      description: "You'll have the condominium to yourself.",
    },
    {
      id: 2,
      name: "Self check-in",
      image: "/images/checkmark-square-2.png",
      description: "You can check in with the doorman.",
    },
    {
      id: 3,
      name: "Sparkling clean",
      image: "/images/solid.png",
      description: "10 recent guests said this place was sparkling clean.",
    },
    {
      id: 4,
      name: "Rowdra is a Superhost ",
      image: "/images/single-01.png",
      description:
        "Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests.",
    },
  ];

  const hostName =
    userData?.user?.displayName || userData?.user?.email || "Host";

  return (
    <div className="apartment">
      <Container>
        <SecondaryHeader />
      </Container>
      {match ? (
        <>
          <div className="apartment_header_img mb-3">
            <img
              src="/images/photo-1560347876-aeef00ee58a1.jpeg"
              alt="demo apartment"
            />
            <img src={match.image} alt={match.title} />
          </div>
          <Container>
            <Row>
              <Col md={6} className="ps-md-5">
                <div className="apartment_header">
                  <h4>{match.title}</h4>
                  <div className="apartment_host_badge">
                    <Avatar
                      src={userData?.user?.photoURL || undefined}
                      alt={hostName}
                      sx={{
                        width: 56,
                        height: 56,
                        bgcolor: "#079992",
                        border: "2px solid #2bde8c",
                        fontWeight: 700,
                      }}
                    >
                      {hostName.charAt(0).toUpperCase()}
                    </Avatar>
                    <span className="apartment_host_name">{hostName}</span>
                  </div>
                </div>
                <div className="apartment_search_info">
                  <strong>{hotels.searchItem?.location || "Dhaka, Bangladesh"}</strong>{" "}
                  <br />
                  <span>{`${match.guest} guests ${match.bedroom} bedrooms ${match.bed} beds ${match.bath} baths`}</span>
                </div>
                <div className="apartment_feature_list">
                  {featureList.map((item) => (
                    <div key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div>
                        <strong>{item.name}</strong>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="apartment_feature_more">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quisquam asperiores repellendus quibusdam provident culpa
                    eum aspernatur assumenda, quas porro quaerat ratione harum
                    quasi minima labore est enim nihil, earum corrupti molestias
                    tempora praesentium ullam illum? Nostrum quia ipsum odio
                    quae cum ut,
                  </p>
                  <p>
                    Deserunt minima facere aspernatur, architecto neque vel
                    cumque quis praesentium voluptates expedita tenetur modi
                    dolorum nemo inventore id. Odio adipisci quo suscipit
                    cupiditate ratione recusandae. Corrupti ducimus.
                  </p>
                  {showMore && (
                    <p>
                      Assumenda temporibus facilis. Blanditiis provident minima
                      aliquam culpa consectetur. Repellat soluta consectetur enim
                      accusamus sed dolor in corporis id earum voluptas modi magni
                      fugit non, debitis officia alias perferendis vel.
                    </p>
                  )}
                  <button
                    type="button"
                    className="apartment_read_more_btn"
                    onClick={() => setShowMore(!showMore)}
                  >
                    <span>
                      {showMore ? "Show less" : "Read more about the space"}
                    </span>
                    <i
                      className={`fas ${
                        showMore ? "fa-chevron-up" : "fa-chevron-down"
                      }`}
                    ></i>
                  </button>
                </div>
                <div className="apartment_reviews">
                  <h5>Reviews </h5>
                  <span>
                    <i
                      className="fas fa-star"
                      style={{ color: "#079992", marginRight: ".25rem" }}
                    ></i>
                    {match.avgRating} ({match.totalRating} reviews)
                  </span>
                </div>
              </Col>
              <Col md={6}>
                <ReserveForm
                  match={match}
                  searchItem={hotels.searchItem}
                  show={true}
                />
              </Col>
            </Row>
          </Container>
        </>
      ) : (
        <Container className="py-5 text-center">
          <p>{hotels.loading ? "Loading apartment details..." : "Apartment not found."}</p>
        </Container>
      )}
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    hotels: state.hotels,
    userData: state.authentication,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    fetchHotels: () => dispatch(fetchHotels()),
    handleSelectHotel: (hotel) => dispatch(handleSelectHotel(hotel)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Apartment);
