import React from "react";
import { Link } from "react-router-dom";

function Masthead() {
  return (
    <div className="container-fluid masthead-container">
      <div className="row masthead-content">
        <div className="col-12 text-center">
          <h1 className="masthead-title animate__animated animate__fadeInDown">
            Sign-Based Storytelling Platform for
            <span className="highlight"> Hearing-Impaired Children</span>
          </h1>
          <div className="divider animate__animated animate__fadeIn animate__delay-1s" />
          <p className="masthead-subtitle animate__animated animate__fadeIn animate__delay-1s">
            An inclusive learning environment that combines child-friendly
            stories, 3D ASL avatar animation, audio narration, and sign
            practice in one platform.
          </p>
          <div className="cta-container animate__animated animate__fadeInUp animate__delay-2s">
            <Link className="cta-button" to="/sign-kit/storybooks">
              Open Story Library <i className="fas fa-chevron-right ml-2" />
            </Link>
            <Link className="cta-button-outline ml-3" to="/sign-kit/convert">
              Try ASL Narration
            </Link>
          </div>
        </div>
      </div>

      <div className="masthead-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="scroll-indicator animate__animated animate__fadeIn animate__delay-3s">
        <span></span>
      </div>
    </div>
  );
}

export default Masthead;
