import React from 'react';
import { Container } from 'react-bootstrap';
import './Home.css';
import Header from '../Header/Header';
import HomeMain from '../HomeMain/HomeMain';
import HomeSidebar from '../HomeSidebar/HomeSidebar';

const Home = () => {
  return (
    <>
      <Header />
      <Container className="home pb-4">
        <h5 className="my-3">Where do you want to go</h5>
        <section className="row d-flex">
          <div className="col-md-6 col-lg-4">
            <HomeSidebar />
          </div>
          <div className="col-md-6 col-lg-8">
            <HomeMain />
          </div>
        </section>
      </Container>
    </>
  );
};

export default Home;
