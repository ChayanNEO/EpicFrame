import React from "react";
import "./Birthday.Page.css";

const birthdayPackages = [
  {
    id: 1,
    img: "./public/virtual_silver.png",
    title: "Silver Package",
    details: "Up to 100 attendees, single-platform live streaming with one HD camera, basic virtual background or banner, host for online audience, simple on-screen graphics, technical support for setup and troubleshooting, up to two hours of event duration.",
    nights: "2 Hours",
    oldPrice: "₹18,000",
    newPrice: "₹15,000",
  },
  {
    id: 2,
    img: "./public/virtual_gold.png",
    title: "Gold Package",
    details: "Up to 300 attendees, multi-platform live streaming with two HD cameras, branded virtual background, professional sound system, dedicated online event host, on-screen graphics and lower thirds, Q&A or poll integration, full technical support, up to three hours of event duration.",
    nights: "3 Hours",
    oldPrice: "₹30,000",
    newPrice: "₹25,500",
  },
  {
    id: 3,
    img: "./public/virtual_diamond.png",
    title: "Diamond Package",
    details: "Up to 500 attendees, multi-platform 4K live streaming with multiple camera angles, custom-branded virtual stage, professional sound and lighting setup, dual hosts for audience engagement, interactive features like polls, quizzes, and breakout rooms, live chat moderation, event recording, full technical team, up to four hours of event duration.",
    nights: "4 Hours",
    oldPrice: "₹40,000",
    newPrice: "₹30,000",
  },
];

const BirthdayPage = () => {
  return (
    <div className="birthday-container">
      <h2 className="page-title">🎉 Virtual Event Packages 🎉</h2>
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
