import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useKidMode } from "../Components/KidModeToggle";
import { storyLibrary } from "../data/storyLibrary";
import "../css/KidMode.css";

const StoryBooks = () => {
  const { isKidMode } = useKidMode();
  const navigate = useNavigate();

  const playStory = (storyId) => {
    navigate(`/sign-kit/video/${storyId}`);
  };

  return (
    <div
      className="container-fluid p-5 min-vh-100"
      style={{
        background: isKidMode
          ? "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)"
          : "#f8f9fa",
      }}
    >
      <div className="row">
        <div className="col-12 text-center mb-5">
          <h1
            className={`display-3 fw-bold bounce ${
              isKidMode ? "text-primary" : ""
            }`}
          >
            Story Library
          </h1>
          <p className={`lead ${isKidMode ? "fs-3" : ""}`}>
            Child-friendly stories designed for ASL animation, audio narration,
            and simple visual learning.
          </p>
          <p className="mx-auto text-muted" style={{ maxWidth: "900px" }}>
            Each story includes narration text, a simplified ASL script for the
            3D avatar, and a learning focus you can explain clearly during your
            final review.
          </p>
        </div>
      </div>

      <div className="row g-4">
        {storyLibrary.map((story) => (
          <div key={story.id} className="col-lg-4 col-md-6">
            <div
              className={`card h-100 story-card shadow-lg border-0 ${
                isKidMode ? "kid-mode-active" : ""
              }`}
            >
              <div className="card-header bg-transparent text-center py-4">
                <div className={`display-1 mb-3 ${isKidMode ? "bounce" : ""}`}>
                  {story.coverEmoji}
                </div>
                <h3 className="card-title fw-bold">{story.title}</h3>
                <p className="text-muted mb-0">{story.theme}</p>
              </div>
              <div className="card-body p-4">
                <p className="card-text fs-5">{story.preview}</p>
                <p className="small text-muted mb-2">
                  Age group: {story.ageGroup}
                </p>
                <p className="mb-3">{story.summary}</p>
                <div className="story-emojis mb-3 fs-2">{story.sceneEmoji}</div>
                <div className="small">
                  <strong>Learning focus:</strong>{" "}
                  {story.learningFocus.join(", ")}
                </div>
              </div>
              <div className="card-footer bg-transparent border-0 pt-0">
                <button
                  className={`btn w-100 fs-4 fw-bold ${
                    isKidMode ? "btn-large kid-toggle-btn bounce" : "btn-primary"
                  }`}
                  onClick={() => playStory(`${story.id}-builtin`)}
                >
                  Open Story Demo
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <Link
          to="/sign-kit/home"
          className={`btn btn-outline-primary fs-4 px-5 py-3 ${
            isKidMode ? "kid-toggle-btn" : ""
          }`}
        >
          Back to Home
        </Link>
      </div>

      <style jsx>{`
        .story-card {
          transition: all 0.3s ease;
        }
        .story-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2) !important;
        }
        .kid-mode-active .story-card {
          border: 5px solid #ffe66d !important;
          animation: bounce 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default StoryBooks;
