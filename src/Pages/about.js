import React from 'react'
import aboutimage from "../Images/img3.jpeg";
function about() {
  return (
    <div>{/* About Section */}

<section className="about-section py-5" id="about">
  <div className="container">

    <div className="text-center mb-5">
      <p className="section-subtitle">GET TO KNOW ME</p>
      <h2 className="section-title">
        About <span>Me</span>
      </h2>
    </div>

    <div className="row align-items-center">

      {/* About Image */}
      <div className="col-lg-5 mb-4 mb-lg-0">
        <div className="about-image-box">
          <img
            src={aboutimage}
            alt="About Me"
            className="about-image"
          />
        </div>
      </div>

      {/* About Content */}
      <div className="col-lg-7">

        <h3>Hello! I'm a Web Developer</h3>

        <p className="about-description">
          I am a passionate web developer interested in
          building modern and responsive web applications.
          I enjoy learning new technologies and creating
          user-friendly digital experiences.
        </p>

        <p className="about-description">
          My focus is on React JS, JavaScript, HTML, CSS,
          Bootstrap and Node.js. I always try to improve
          my development skills by building real-world projects.
        </p>

        <div className="row about-details">

          <div className="col-sm-6">
            <p><strong>Name:</strong> SANJAY SINGH</p>
            <p><strong>Profile:</strong> MERN Developer</p>
          </div>

          <div className="col-sm-6">
            <p><strong>Email:</strong> sanjay.webcodes@gmail.com</p>
            <p><strong>Location:</strong> India</p>
          </div>

        </div>

        <a href="#contact" className="btn btn-primary mt-3">
          Let's Talk <i className="bi bi-chat-dots"></i>
        </a>

      </div>

    </div>
  </div>
</section>
</div>
  )
}

export default about




