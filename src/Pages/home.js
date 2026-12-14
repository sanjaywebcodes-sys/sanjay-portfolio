import React from "react";
import { Link } from "react-router-dom";
import profilephoto from "../Images/img1.jpeg";
function Home() {
  return (
    <div className="portfolio-home">
      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="container">
          <div className="row align-items-center min-vh-100">

            {/* Left Content */}
            <div className="col-lg-7 hero-content">

              <p className="welcome-text">
                <i className="bi bi-hand-wave"></i> Hello, Welcome to my portfolio
              </p>

              <h1>
                I'm <span>SANJAY SINGH</span>
              </h1>

              <h2>
                MERN Stack Developer
              </h2>

              <p className="hero-description">
                I am a passionate web developer who loves creating
                modern, responsive and user-friendly websites
                using React JS and modern web technologies.
              </p>

              <div className="hero-buttons">
                <Link to="/contact" className="btn btn-primary">
                  Contact Me <i className="bi bi-arrow-right"></i>
                </Link>

                <Link to="/resume.pdf" download className="btn btn-outline-light">
                  Download CV <i className="bi bi-download"></i>
                </Link>
              </div>

              {/* Social Icons */}
              <div className="social-links">
                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  <i className="bi bi-github"></i>
                </a>

                <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                  <i className="bi bi-linkedin"></i>
                </a>

                <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                  <i className="bi bi-instagram"></i>
                </a>
              </div>

            </div>

            {/* Right Image */}
            <div className="col-lg-5 text-center">
              <div className="profile-image-box">

                <img
                  src={profilephoto}
                  alt="Sanjay Singh"
                  className="profile-image"
                />

              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;