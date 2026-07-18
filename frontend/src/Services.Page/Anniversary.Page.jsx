import React from "react";
import "./Birthday.Page.css";

const birthdayPackages = [
  {
    id: 1,
    img: "./public/ani_silver.png",
    title: "Silver Package",
    details: "Elegant balloon and floral decor, table setup with linen covers, comfortable seating arrangement, light background music playlist, one-tier anniversary cake (vanilla or chocolate), professional photographer for one and a half hours with fifteen edited photos.",
    nights: "3 Hours",
    oldPrice: "₹25,000",
    newPrice: "₹20,000",
  },
  {
    id: 2,
    img: "./public/ani_gold.png",
    title: "Gold Package",
    details: "Themed floral decor with anniversary backdrop, premium table covers and chair sashes, professional sound system, two-tier designer cake with custom flavor, two photographers for two hours with twenty-five edited photos, light snacks and beverages.",
    nights: "4 Hours",
    oldPrice: "₹42,000",
    newPrice: "₹35,500",
  },
  {
    id: 3,
    img: "./public/ani_diamond.png",
    title: "Diamond Package",
    details: "Luxury stage setup with fresh flowers and candles, high-end seating with satin covers and floral centerpieces, live music or DJ entertainment, three-tier designer cake with custom theme, complete photography and videography package, full buffet with vegetarian and non-vegetarian options, event host and professional entertainment show such as a live singer or dance troupe.",
    nights: "6 Hours",
    oldPrice: "₹65,000",
    newPrice: "₹55,000",
  },
];

const BirthdayPage = () => {
  return (
    <div className="birthday-container">
      <h2 className="page-title">🎉 Anniversary Packages 🎉</h2>
      <p className="subtitle">We found {birthdayPackages.length} amazing packages for your special day</p>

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
                <button className="btn-download"> Book Now </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BirthdayPage;
