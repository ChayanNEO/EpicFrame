import React from "react";
import "./Birthday.Page.css";

const birthdayPackages = [
  {
    id: 1,
    img: "./public/Hybrid_Silver.png",
    title: "Silver Package",
    details: "Up to 50 guests, basic in-person venue setup with stage and seating, standard floral décor, two wireless microphones, single-camera live streaming to one platform, basic lighting, event host for in-person audience, technical support for streaming setup.",
    nights: "4 Hours",
    oldPrice: "₹28,000",
    newPrice: "₹24,000",
  },
  {
    id: 2,
    img: "./public/Hybrid_Gold.png",
    title: "Gold Package",
    details: "Up to 100 guests, themed venue decor with backdrop, premium seating arrangement, multi-camera live streaming to two platforms, professional sound system with four microphones, dedicated event host for both in-person and online audience, on-screen graphics for live viewers, technical support team.",
    nights: "5 Hours",
    oldPrice: "₹45,000",
    newPrice: "₹38,000",
  },
  {
    id: 3,
    img: "./public/Hybrid_Diamond.png",
    title: "Diamond Package",
    details: "Up to 150 guests, luxury stage decor with LED screen, premium seating and lighting, multi-camera 4K live streaming to multiple platforms, professional sound and mixing desk, dedicated event hosts for both audiences, live chat moderation, recording of entire event, complete technical crew and backup internet connectivity.",
    nights: "6 Hours",
    oldPrice: "₹70,000",
    newPrice: "₹60,000",
  },
];

const BirthdayPage = () => {
  return (
    <div className="birthday-container">
      <h2 className="page-title">🎉 Hybrid Event Planning Packages 🎉</h2>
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
