import React from "react";
import "./Birthday.Page.css";

const birthdayPackages = [
  {
    id: 1,
    img: "./public/wed1.png",
    title: "Silver Package",
    details: "Upto 200 guests, elegant stage decor with floral arrangements, basic seating setup with chair covers, standard lighting and sound system, three-tier wedding cake, photographer for four hours, buffet catering with vegetarian menu, event coordination team.",
    nights: "6 Hours",
    oldPrice: "₹2,20,000",
    newPrice: "₹1,80,000",
  },
  {
    id: 2,
    img: "./public/wed2.png",
    title: "Gold Package",
    details: "Up to 400 guests, premium stage decor with fresh flowers and backdrop, luxury seating with satin covers and centerpieces, advanced lighting and sound system, four-tier designer wedding cake, photography and videography team for six hours, buffet catering with vegetarian and non-vegetarian menu, event host and coordination team.",
    nights: "8 Hours",
    oldPrice: "₹3,50,000",
    newPrice: "₹2,90,000",
  },
  {
    id: 3,
    img: "./public/wed3.png",
    title: "Diamond Package",
    details: "Up to 600 guests, luxury stage setup with LED screens and floral arch, premium seating with designer table settings, professional lighting and sound system, five-tier custom wedding cake, full-day photography and videography coverage including drone shots, premium buffet catering with live counters, celebrity or professional MC, complete event management team with backstage coordination.",
    nights: "Full Day",
    oldPrice: "₹5,00,000",
    newPrice: "₹4,20,000",
  },
];

const BirthdayPage = () => {
  return (
    <div className="birthday-container">
      <h2 className="page-title">🎉 Wedding Packages 🎉</h2>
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
                <button className="btn-download">Download</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BirthdayPage;
