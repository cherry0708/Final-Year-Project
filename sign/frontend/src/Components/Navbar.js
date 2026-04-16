import React from "react";
import { Link } from "react-router-dom";
import logo from "../Assets/logo.jpg";
import { useKidMode } from "./KidModeToggle";
import "../css/KidMode.css";

function Navbar() {
  const { isKidMode, toggleKidMode } = useKidMode();

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top py-3 ${
        isKidMode ? "kid-mode-active" : "navbar-dark bg-dark"
      }`}
      id="mainNav"
      style={
        isKidMode
          ? { background: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%)" }
          : {}
      }
    >
      <div className="container px-4 px-lg-5">
        <Link to="/sign-kit/home" className="navbar-brand mb-0 h1">
          <img
            src={logo}
            width="30"
            height="30"
            className="d-inline-block align-top me-3"
            alt="Logo"
          />
          SignLingua ASL Stories
        </Link>
        <button
          className="navbar-toggler navbar-toggler-right"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarResponsive"
          aria-controls="navbarResponsive"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarResponsive">
          <ul className="navbar-nav ms-auto my-2 my-lg-0">
            <li className="nav-item">
              <Link
                to="/sign-kit/home"
                className={`nav-link ${isKidMode ? "kid-mode-active" : "active"}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/sign-kit/storybooks" className="nav-link">
                Story Library
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/sign-kit/convert" className="nav-link">
                Text and Voice to ASL
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/sign-kit/learn-sign" className="nav-link">
                Learn Core Signs
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/sign-kit/detect" className="nav-link">
                Practice Detection
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/sign-kit/signquiz" className="nav-link">
                Quiz
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Logout
              </Link>
            </li>
          </ul>
          <button
            className={`btn ms-3 kid-toggle-btn ${isKidMode ? "active" : ""}`}
            onClick={toggleKidMode}
            title="Toggle Kid Mode"
          >
            {isKidMode ? "Kid Mode ON" : "Kid Mode OFF"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
