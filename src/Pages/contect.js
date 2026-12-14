
import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = 'your@email.com';

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <div className="text-center mb-5">
          <span className="contact-subtitle">GET IN TOUCH</span>
          <h2 className="contact-title">
            Contact <span>Me</span>
          </h2>
          <p className="contact-description">
            Have a project in mind? Let's work together.
          </p>
        </div>

        <div className="row g-4">

          {/* Contact Information */}
          <div className="col-lg-5">
            <div className="contact-info-card h-100">
              <h3>Let's Talk</h3>
              <p>
                I am always open to discussing new projects,
                creative ideas and opportunities.
              </p>

              <div className="contact-info-item">
                <i className="bi bi-envelope"></i>
                <div>
                  <h6>Email</h6>
                  <p>sanjay.webcodes@gmail.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <i className="bi bi-telephone"></i>
                <div>
                  <h6>Phone</h6>
                  <p>+91 72xxxxxx81</p>
                </div>
              </div>

              <div className="contact-info-item">
                <i className="bi bi-geo-alt"></i>
                <div>
                  <h6>Location</h6>
                  <p>India</p>
                </div>
              </div>

              <div className="contact-social">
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
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="contact-form-card">
              <h3>Send Me a Message</h3>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <input
                      type="text"
                      name="subject"
                      className="form-control"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <textarea
                      name="message"
                      className="form-control"
                      rows="6"
                      placeholder="Write your message..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="contact-btn">
                      Send Message <i className="bi bi-send"></i>
                    </button>
                  </div>

                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact
