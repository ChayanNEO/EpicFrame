import React from "react";
import { Link } from "react-router-dom";
import "./Birthday.Page.css";

const birthdayPackages = [
  {
    id: 1,
    img: "./public/birth_silver.png",
    title: "Silver Package",
    details:
      "Balloon decor & welcome banner, basic seating arrangement with table linen, background music playlist, 1-tier cake (vanilla or chocolate), Photographer for 1 hour (10 edited photos).",
    nights: "3 Hours",
    oldPrice: "₹18,000",
    newPrice: "₹15,000",
    key: "silver",
  },
  {
    id: 2,
    img: "./public/birth_gold.png",
    title: "Gold Package",
    details:
      "Themed decor with balloon arch & backdrop, upgraded tableware & chair covers, sound system with curated playlist, 2-tier designer cake (flavor of choice), 2 photographers for 2 hours (20 edited photos), light snacks & soft beverages.",
    nights: "6 Hours",
    oldPrice: "₹32,000",
    newPrice: "₹25,000",
    key: "gold",
  },
  {
    id: 3,
    img: "./public/birth_diamond.png",
    title: "Diamond Package",
    details:
      "Luxury decor with fresh flowers & premium backdrop, premium seating with satin covers & centerpieces, live music or professional DJ setup, 3-tier designer cake (custom theme), full photography & videography coverage, buffet catering (veg & non-veg options), party host & professional entertainment (magician, clown, or dance act).",
    nights: "12 Hours",
    oldPrice: "₹55,000",
    newPrice: "₹45,000",
    key: "diamond",
  },
];

const BirthdayPage = () => {
  return (
    <div className="birthday-container">
      <h2 className="page-title">🎉 Birthday Celebration Packages 🎉</h2>
      <p className="subtitle">
        We found {birthdayPackages.length} amazing packages for your special day
      </p>

      <div className="package-list">
        {birthdayPackages.map((pkg) => (
          <div className="package-card" key={pkg.id}>
            <img src={pkg.img} alt={pkg.title} className="package-img" />

            <div className="package-info">
              <h3>{pkg.title}</h3>
              <p>{pkg.details}</p>

              <div className="package-meta">
                <span className="nights">{pkg.nights}</span>

                <div className="price-section">
                  <span className="old-price">{pkg.oldPrice}</span>
                  <span className="new-price">{pkg.newPrice}</span>
                </div>
              </div>

              <div className="btn-group">
                <Link to="/BookingForm" className="btn-download">
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BirthdayPage;
