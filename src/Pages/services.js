
import React from 'react';

function Services() {
  const services = [
    {
      icon: 'bi-code-slash',
      title: 'Web Development',
      description:
        'Modern, responsive and user-friendly websites using HTML, CSS, JavaScript and React JS.'
    },
    {
      icon: 'bi-window',
      title: 'Frontend Development',
      description:
        'Interactive and attractive user interfaces with React JS, Bootstrap 5 and modern CSS.'
    },
    {
      icon: 'bi-server',
      title: 'Backend Development',
      description:
        'Secure backend applications, REST APIs and server-side functionality using Node.js and Express.js.'
    },
    {
      icon: 'bi-database',
      title: 'Database Management',
      description:
        'Database design, data storage and management using MongoDB and Mongoose.'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">

        <div className="text-center mb-5">
          <span className="services-subtitle">WHAT I DO</span>
          <h2 className="services-title">
            My <span>Services</span>
          </h2>
          <p className="services-description">
            I provide modern web development solutions using MERN Stack.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="service-card h-100">

                <div className="service-icon">
                  <i className={`bi ${service.icon}`}></i>
                </div>

                <h4>{service.title}</h4>

                <p>{service.description}</p>

                <a href="#contact" className="service-link">
                  Contact Me <i className="bi bi-arrow-right"></i>
                </a>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services