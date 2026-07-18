import React from "react";
import { Link } from "react-scroll";

const HeroSection = () => {
  return (
    <section className="hero">
      <img src="/eventmain.jpeg" alt="restaurant" />
      <div className="item">
        <h3>Event Management</h3>
        <div>
          <h1>Organize the best event with us</h1>
          <p>
           The Best Events brings the Best Memories 
          </p>
          <Link to="contact" spy={true} smooth={true} duration={500}>
            BOOK NOW
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
