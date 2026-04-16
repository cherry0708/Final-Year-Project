import React from "react";
import { Link } from "react-router-dom";
import imgConvert from "../../Assets/convert.png";
import imgLearnSign from "../../Assets/learn-sign.jpg";
import imgVideos from "../../Assets/videos.png";

function Services() {
  const services = [
    {
      title: "ASL Story Playback",
      description:
        "Browse built-in stories prepared for children and play them as simplified ASL avatar sequences with supporting audio narration and learning outcomes.",
      image: imgVideos,
      link: "/sign-kit/storybooks",
    },
    {
      title: "Text and Voice to ASL",
      description:
        "Teachers and students can type a sentence or use speech input, then watch the 3D avatar convert the content into sign-supported output for storytelling practice.",
      image: imgConvert,
      link: "/sign-kit/convert",
    },
    {
      title: "Learning and Practice Modules",
      description:
        "Children can learn core signs, practice webcam-based recognition, and reinforce retention through interactive quiz and detection modules.",
      image: imgLearnSign,
      link: "/sign-kit/learn-sign",
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center section-header">
            <h2 className="section-title">
              Core <span className="highlight">Modules</span>
            </h2>
            <div className="section-divider">
              <div className="divider-line"></div>
              <div className="divider-icon">
                <i className="fas fa-hands"></i>
              </div>
              <div className="divider-line"></div>
            </div>
            <p className="section-description">
              The project is organized around storytelling, conversion, and
              practice. This makes it easy to explain both the user journey and
              the technical contribution in your viva.
            </p>
          </div>
        </div>

        <div className="row services-grid">
          {services.map((service, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={index}>
              <div className="service-card">
                <div className="card-image-container">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="card-image"
                  />
                  <div className="image-overlay"></div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-text">{service.description}</p>
                  <Link to={service.link} className="service-button">
                    Explore Now <i className="fas fa-arrow-right ml-2"></i>
                  </Link>
                </div>
                <div className="card-corner">
                  <span>0{index + 1}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
