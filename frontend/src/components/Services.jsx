import React from "react";
import { NavLink } from "react-router-dom";

const Services = () => {
  const services = [
    {
      id: 1,
      url: "/birthday.jpg",
      link:'/BirthdayPage',
      title: "Birthday Planning",
    },
    {
      id: 2,
      url: "/anniversary.jpg",
      link:'/AnniversaryPage' ,
      title: "Anniversary Planning",
    },
    {
      id: 3,
      url: "/virtual.jpg",
      link:'/VirtualPage' ,
      title: "Virtual Event Planing",
    },
    {
      id: 4,
      url: "/camping.jpg",
      link:'/CampingPage' ,
      title: "Camping Event Planning",
    },
    {
      id: 5,
      url: "/hybrid.jpg",
      link:'/HybridPage' ,
      title: "Hybrid Event Planning",
    },
    {
      id: 6,
      url: "/wedding.jpg",
      link:'/WeddingPage' ,
      title: "Wedding Planning",
    },
  ];
  return (
    <>
      <div className="services container">
        <h2>OUR SERVICES</h2>
        <div className="banner">
          {services.map((element) => {
            return (
              <NavLink to={`${element.link}`}>
                <div className="item" key={element.id}>
                  <h3>{element.title}</h3>
                  <img src={element.url} alt={element.title} />
                </div>
              </NavLink>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Services;
