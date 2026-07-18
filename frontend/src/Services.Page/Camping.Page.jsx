import React from "react";
import "./Birthday.Page.css";

const birthdayPackages = [
  {
    id: 1,
    img: "./public/camp_silver.png",
    title: "Silver Package",
    details: "Basic camping tents for up to ten people, sleeping bags and floor mats, campfire setup with firewood, light evening snacks, morning tea and breakfast, guided nature walk.",
    nights: "1 Night",
    oldPrice: "₹15,000",
    newPrice: "₹12,000",
  },
  {
    id: 2,
    img: "./public/camp_gold.png",
    title: "Gold Package",
    details: "Spacious all-weather tents for up to fifteen people, sleeping bags with foam mattresses, campfire with marshmallow roasting, evening snacks and barbecue dinner, morning tea and breakfast, guided trek with photography, portable washroom facilities.",
    nights: "1 Night",
    oldPrice: "₹27,000",
    newPrice: "₹22,000",
  },
  {
    id: 3,
    img: "./public/wed2.png",
    title: "Diamond Package",
    details: "Luxury tents with bedding and pillows for up to twenty people, private campfire with seating area, full-course barbecue dinner and morning breakfast buffet, stargazing session with telescope, guided adventure trek with photography and videography, portable washroom and shower facilities, 24/7 campsite assistance.",
    nights: "2 Days / 1 Night",
    oldPrice: "₹42,000",
    newPrice: "₹35,000",
  },
];

const BirthdayPage = () => {
  return (
    <div className="birthday-container">
      <h2 className="page-title">🎉 Camping Packages 🎉</h2>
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
