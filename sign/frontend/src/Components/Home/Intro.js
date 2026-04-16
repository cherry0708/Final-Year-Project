import React from "react";

function Intro() {
  return (
    <section id="intro" className="intro-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 text-center">
            <h2 className="section-title">
              Platform <span className="highlight">Objective</span>
            </h2>
            <div className="section-divider">
              <div className="divider-line"></div>
              <div className="divider-icon">
                <i className="fas fa-hand-peace"></i>
              </div>
              <div className="divider-line"></div>
            </div>
            <p className="section-description">
              This project is designed to support hearing-impaired children
              through visual storytelling. The platform converts story scripts
              into ASL-style avatar animation, adds audio narration for
              inclusive classroom use, and provides practice modules that help
              children learn, repeat, and recognize signs.
              <span className="highlight-text">
                {" "}
                The goal is communication, engagement, and confidence.
              </span>{" "}
              Every major screen in this project supports one of those three
              outcomes.
            </p>

            <div className="intro-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="fas fa-book-open"></i>
                </div>
                <span className="feature-text">Story-Centered Learning</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="fas fa-sign-language"></i>
                </div>
                <span className="feature-text">ASL Avatar Animation</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="fas fa-volume-up"></i>
                </div>
                <span className="feature-text">Audio Narration Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="intro-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
    </section>
  );
}

export default Intro;
