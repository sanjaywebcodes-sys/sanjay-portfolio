
import React from "react";
import { Link } from "react-router-dom";
import profilephoto from "../Images/img1.jpeg";

function Home() {
  return (
    <div className="portfolio-home">
      <section className="hero-section" id="home">
        <div className="container">
          <div className="row align-items-center min-vh-100">

            <div className="col-lg-7 hero-content">

              <p className="welcome-text">
                <i className="bi bi-hand-wave"></i>
                {" "}Hello, Welcome to my portfolio
              </p>

              <h1>
                I'm <span>SANJAY SINGH</span>
              </h1>

              {/* Mobile Photo */}
              <div className="mobile-profile-image">
                <div className="profile-image-box">
                  <img
                    src={profilephoto}
                    alt="Sanjay Singh"
                    className="profile-image"
                  />
                </div>
              </div>

              <h2>MERN Stack Developer</h2>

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

              <div className="social-links">
                <a href="#" target="_blank" rel="noreferrer">
                  <i className="bi bi-github"></i>
                </a>

                <a href="#" target="_blank" rel="noreferrer">
                  <i className="bi bi-linkedin"></i>
                </a>

                <a href="https://www.instagram.com/sanjay.webdev?hvrq=ZnUzOWNhNjY5cW91" target="_blank" rel="noreferrer">
                  <i className="bi bi-instagram"></i>
                </a>
              </div>

            </div>

            {/* Desktop Photo */}
            <div className="col-lg-5 text-center desktop-profile-image">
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
