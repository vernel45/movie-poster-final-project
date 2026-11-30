import React from 'react'
import background from '../assets/background.jpg'
import { Link } from "react-router-dom";

const Landing = () => {
  return (
   
    <section id="Landing">
      <img
        src={background}
        alt=""
        className="Landing__background"
      />

      <div className="Landing__content">
        <h1 className="Landing__title">
          Welcome to Movie Finder
        </h1>

        <p className="Landing__para">
          Discover new movies, explore your favorites, and find
          your next movie to watch!
        </p>

        <Link to="/movie" className="Landing__btn">
          Find Your Movies
        </Link>
      </div>
    </section>
  );
};

export default Landing;
  