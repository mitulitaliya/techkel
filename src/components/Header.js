// src/components/Header.js
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from "react-router-dom";
import logo from '../assets/images/techkel_logo.svg';
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import mobile_logo from '../assets/images/mobile_logo.svg';

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg custom_header ${isSticky ? 'sticky' : ''}`}>
      <div className="container-fluid px-0">
        <a className="desktop_logo" href="/"><img src={logo} alt="Techkel Logo" /></a>
        <a className="mobile_logo" href="/"><img src={mobile_logo} alt="Techkel Logo" /></a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mr_34">
            <li className="nav-item"><NavLink className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} to="/">Innovate with Us</NavLink></li>
            <li className="nav-item"><NavLink className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} to="/what-we-do-best">What We Do Best</NavLink></li>
            <li className="nav-item"><NavLink className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} to="/work-that-speaks">Work That Speaks</NavLink></li>
            <li className="nav-item"><NavLink className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} to="/grow-with-us">Grow With Us</NavLink></li>
            <li className="nav-item"><NavLink className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} to="/who-we-are">Who We Are</NavLink></li>
            <li className="nav-item"><NavLink className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} to="/meet-our-experts">Meet Our Experts</NavLink></li>
            <li className="nav-item"><NavLink className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} to="/hire-a-developer">Hire a Developer</NavLink></li>
          </ul>
        </div>
        <NavLink to="/contact-us" className='btn btn_primary'>Let’s Connect <img src={button_right_arrow} alt="Arrow Icon" className="ml_2" /></NavLink>
      </div>
    </nav>
  );
};

export default Header;
