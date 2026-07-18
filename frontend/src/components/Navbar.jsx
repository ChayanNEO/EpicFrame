import React, { useState } from "react";
import { Link } from "react-scroll";
import { NavLink, useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import "./Navbar.css";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setShowMenu(!showMenu);

  const handleSignOut = () => {
    logout();
    navigate("/Login");
  };

  return (
    <nav className="navbar">
      <div className="navbar__container">
        {/* Logo */}
        <div className="navbar__logo">
          <NavLink to="/">EpicFrame</NavLink>
        </div>

        {/* Navigation Links */}
        <div className={`navbar__links ${showMenu ? "active" : ""}`}>
          <Link to="hero" spy={true} smooth={true} duration={500}>
            HOME
          </Link>
          <Link to="services" spy={true} smooth={true} duration={500}>
            SERVICES
          </Link>
          <Link to="about" spy={true} smooth={true} duration={500}>
            ABOUT
          </Link>
          <Link to="contact" spy={true} smooth={true} duration={500}>
            CONTACT
          </Link>
          
        </div>

        {/* Call-to-action buttons (desktop) */}
        <div className="navbar__actions">
          {user ? (
            <>
              <NavLink to="/MyBookings" className="btn btn-login">
                MY BOOKINGS
              </NavLink>
              <NavLink to="/Inbox" className="btn btn-login">
                MESSAGES
              </NavLink>
              {user.role === "organizer" && (
                <NavLink to="/Organizer" className="btn btn-login">
                  ORGANIZER
                </NavLink>
              )}
              {user.role === "sponsor" && (
                <NavLink to="/Sponsor" className="btn btn-login">
                  SPONSOR
                </NavLink>
              )}
              {user.role === "admin" && (
                <NavLink to="/Admin" className="btn btn-login">
                  ADMIN
                </NavLink>
              )}
              <button className="btn btn-signin" onClick={handleSignOut}>
                SIGN OUT
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn btn-login">
                LOG IN
              </NavLink>
              <NavLink to="/signup" className="btn btn-signin">
                SIGN IN
              </NavLink>
            </>
          )}
        </div>

        {/* Hamburger menu */}
        <div className="navbar__hamburger" onClick={toggleMenu}>
          {showMenu ? <AiOutlineClose size={25} /> : <GiHamburgerMenu size={25} />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
