import React, { useState, useEffect, useRef } from "react";
import "../css/Detect.css";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import Slider from "react-input-slider";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";

import xbot from "../Models/xbot/xbot.glb";
import ybot from "../Models/ybot/ybot.glb";
import xbotPic from "../Models/xbot/xbot.png";
import ybotPic from "../Models/ybot/ybot.png";

import * as words from "../Animations/words";
import * as alphabets from "../Animations/alphabets";
import { defaultPose } from "../Animations/defaultPose";
import { mlApiBaseUrl } from "../Config/api";

const Detect = () => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectedChars, setDetectedChars] = useState([]);
  const [currentChar, setCurrentChar] = useState("");
  const [language, setLanguage] = useState("ASL");
  const [confidence, setConfidence] = useState(0);
  const [sessionId, setSessionId] = useState("");
  const [isAutoDetection, setIsAutoDetection] = useState(true);
  const [inputText, setInputText] = useState("");
  const [isFinalized, setIsFinalized] = useState(false);
  const [bot, setBot] = useState(ybot);
  const [speed, setSpeed] = useState(0.1);
  const [pause, setPause] = useState(800);
  const [animationText, setAnimationText] = useState("");

  const componentRef = useRef({});
  const { current: ref } = componentRef;

  useEffect(() => {
    ref.flag = false;
    ref.pending = false;
    ref.animations = [];
    ref.characters = [];

    ref.scene = new THREE.Scene();
    ref.scene.background = new THREE.Color(0xdddddd);

    const spotLight = new THREE.SpotLight(0xffffff, 2);
    spotLight.position.set(0, 5, 5);
    ref.scene.add(spotLight);
    ref.renderer = new THREE.WebGLRenderer({ antialias: true });

    // Smaller canvas size
    ref.camera = new THREE.PerspectiveCamera(
      40,
      400 / 300, // Fixed aspect ratio
      0.1,
      1000
    );
    ref.renderer.setSize(400, 300); // Fixed size

    const canvasContainer = document.getElementById("animation-canvas");
    if (canvasContainer) {
      canvasContainer.innerHTML = "";
      canvasContainer.appendChild(ref.renderer.domElement);
    }

    ref.camera.position.z = 1.6;
    ref.camera.position.y = 1.4;

    let loader = new GLTFLoader();
    loader.load(
      bot,
      (gltf) => {
        gltf.scene.traverse((child) => {
          if (child.type === "SkinnedMesh") {
            child.frustumCulled = false;
          }
        });
        ref.avatar = gltf.scene;
        // Scale down the avatar
        ref.avatar.scale.set(0.8, 0.8, 0.8);
        ref.scene.add(ref.avatar);
        defaultPose(ref);
      },
      (xhr) => {
        console.log(xhr);
      }
    );
  }, [ref, bot]);

  ref.animate = () => {
    if (ref.animations.length === 0) {
      ref.pending = false;
      return;
    }
    requestAnimationFrame(ref.animate);
    if (ref.animations[0].length) {
      if (!ref.flag) {
        if (ref.animations[0][0] === "add-text") {
          ref.animations.shift();
        } else {
          for (let i = 0; i < ref.animations[0].length; ) {
            let [boneName, action, axis, limit, sign] = ref.animations[0][i];
            if (
              sign === "+" &&
              ref.avatar.getObjectByName(boneName)[action][axis] < limit
            ) {
              ref.avatar.getObjectByName(boneName)[action][axis] += speed;
              ref.avatar.getObjectByName(boneName)[action][axis] = Math.min(
                ref.avatar.getObjectByName(boneName)[action][axis],
                limit
              );
              i++;
            } else if (
              sign === "-" &&
              ref.avatar.getObjectByName(boneName)[action][axis] > limit
            ) {
              ref.avatar.getObjectByName(boneName)[action][axis] -= speed;
              ref.avatar.getObjectByName(boneName)[action][axis] = Math.max(
                ref.avatar.getObjectByName(boneName)[action][axis],
                limit
              );
              i++;
            } else {
              ref.animations[0].splice(i, 1);
            }
          }
        }
      }
    } else {
      ref.flag = true;
      setTimeout(() => {
        ref.flag = false;
      }, pause);
      ref.animations.shift();
    }
    ref.renderer.render(ref.scene, ref.camera);
  };

  const sign = (text) => {
    var str = text.toUpperCase();
    var strWords = str.split(" ");

    for (let word of strWords) {
      if (words[word]) {
        ref.animations.push(["add-text", word + " "]);
        words[word](ref);
      } else {
        for (const [index, ch] of word.split("").entries()) {
          if (index === word.length - 1)
            ref.animations.push(["add-text", ch + " "]);
          else ref.animations.push(["add-text", ch]);
          alphabets[ch](ref);
        }
      }
    }
    if (!ref.pending) {
      ref.pending = true;
      ref.animate();
    }
  };

  useEffect(() => {
    let intervalId;

    if (isDetecting) {
      intervalId = setInterval(async () => {
        try {
          const response = await fetch(
            `${mlApiBaseUrl}/detection_status`,
            {
              method: "GET",
              headers: {
                accept: "application/json",
              },
            }
          );

          if (!response.ok) {
            throw new Error("Network response was not ok");
          }

          const data = await response.json();
          if (data.last_detected_char !== "?") {
            setCurrentChar(data.last_detected_char);
            setConfidence(data.confidence);
            setSessionId(data.session_id);
            setIsAutoDetection(data.auto_detection_enabled);
            setInputText((prev) => prev + data.last_detected_char);
          }

          if (data.final_sentence) {
            setDetectedChars((prev) => [...prev, data.final_sentence]);
            setIsFinalized(true);
          }
        } catch (error) {
          console.error("Error fetching detection status:", error);
        }
      }, 2000);
    }

    return () => clearInterval(intervalId);
  }, [isDetecting, isFinalized]);

  const startDetection = async () => {
    try {
      setIsDetecting(true);
      setDetectedChars([]);
      setCurrentChar("");
      setInputText("");
      setIsFinalized(false);

      const response = await fetch(`${mlApiBaseUrl}/start_detection`, {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: language,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to start detection");
      }
    } catch (error) {
      console.error("Error:", error);
      setIsDetecting(false);
    }
  };

  const stopDetection = async () => {
    try {
      await fetch(`${mlApiBaseUrl}/stop_detection`, {
        method: "POST",
        headers: {
          accept: "application/json",
        },
      });

      await fetch(`${mlApiBaseUrl}/clear_session`, {
        method: "DELETE",
        headers: {
          accept: "application/json",
        },
      });
    } catch (error) {
      console.error("Error stopping detection or clearing session:", error);
    } finally {
      setIsDetecting(false);
      setCurrentChar("");
    }
  };

  const handleBackspace = async () => {
    try {
      await fetch(`${mlApiBaseUrl}/backspace`, {
        method: "POST",
        headers: {
          accept: "application/json",
        },
      });
      setInputText((prev) => prev.slice(0, -1));
    } catch (error) {
      console.error("Error handling backspace:", error);
    }
  };

  const handleEnter = async () => {
    try {
      await fetch(`${mlApiBaseUrl}/enter`, {
        method: "POST",
        headers: {
          accept: "application/json",
        },
      });
      if (inputText) {
        setDetectedChars((prev) => [...prev, inputText]);
        setInputText("");
        setIsFinalized(true);
      }
    } catch (error) {
      console.error("Error handling enter:", error);
    }
  };

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const startAnimation = () => {
    // Use the detected text for animation, not current input
    const textToAnimate = detectedChars.join(" ") || inputText;
    if (textToAnimate.trim()) {
      setAnimationText(textToAnimate);
      sign(textToAnimate);
    }
  };

  const startAnimationFromInput = () => {
    // Use current input text for animation
    if (inputText.trim()) {
      setAnimationText(inputText);
      sign(inputText);
    }
  };

  return (
    <div className="detect-container">
      <div className="detect-header">
        <h1>Sign Language Detection System</h1>
        <p className="subtitle">Real-time character recognition</p>
      </div>

      <div className="detect-content">
        <div className="left-column">
          <div className="status-panel">
            <div className="status-card">
              <h3>Detection Status</h3>
              <div className="status-indicator">
                <span
                  className={`status-dot ${isDetecting ? "active" : ""}`}
                ></span>
                <span>{isDetecting ? "ACTIVE" : "INACTIVE"}</span>
              </div>
              <div className="status-details">
                <p>
                  <strong>Language:</strong> {language}
                </p>
                <p>
                  <strong>Session ID:</strong> {sessionId || "Not started"}
                </p>
                <p>
                  <strong>Auto Detection:</strong>{" "}
                  {isAutoDetection ? "ON" : "OFF"}
                </p>
              </div>
            </div>

            <div className="current-character">
              <h3>Current Character</h3>
              <div className="character-display">
                {currentChar || (
                  <span className="placeholder-char">Waiting for input...</span>
                )}
              </div>
              <div className="confidence-meter">
                <div className="confidence-label">
                  Confidence: {confidence}%
                </div>
                <div className="confidence-bar">
                  <div
                    className="confidence-fill"
                    style={{ width: `${confidence}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="input-section">
            <h3>Current Input</h3>
            <div className="input-control-group">
              <div className="input-container">
                <input
                  type="text"
                  value={inputText}
                  onChange={handleInputChange}
                  placeholder="Characters will appear here as detected..."
                  className="text-input"
                  disabled={isFinalized}
                />
                {isFinalized && (
                  <button
                    className="edit-button"
                    onClick={() => setIsFinalized(false)}
                  >
                    <i className="fas fa-edit"></i> Detect Again
                  </button>
                )}
              </div>
              {isDetecting && (
                <div className="input-action-buttons">
                  <button
                    className="input-action-button backspace-button"
                    onClick={handleBackspace}
                  >
                    <i className="fas fa-backspace"></i> Backspace
                  </button>
                  <button
                    className="input-action-button enter-button"
                    onClick={handleEnter}
                  >
                    <i className="fas fa-arrow-right"></i> Enter
                  </button>
                </div>
              )}
            </div>
            <div className="input-instructions">
              <p>
                <i className="fas fa-info-circle"></i> Characters appear
                automatically as detected
              </p>
            </div>
            <button
              onClick={startAnimationFromInput}
              className="btn btn-primary w-100 btn-style btn-start"
              disabled={!inputText.trim()}
            >
              Animate Current Input
            </button>
          </div>

          <div className="text-output">
            <h3>Detected Text</h3>
            <div className="text-display">
              {detectedChars.length > 0 ? (
                <div className="detected-words">
                  {detectedChars.map((word, index) => (
                    <span key={index} className="detected-word">
                      {word}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="placeholder-text">
                  Your finalized text will appear here
                </p>
              )}
            </div>
            <button
              onClick={startAnimation}
              className="btn btn-primary w-100 btn-style btn-start"
              disabled={detectedChars.length === 0}
            >
              Animate Detected Text
            </button>
          </div>
        </div>

        <div className="right-column">
          <div className="animation-section">
            <h3>Avatar Animation</h3>
            <div className="animation-info">
              Currently animating: {animationText || "Nothing yet"}
            </div>
            <div id="animation-canvas" className="animation-canvas" />
            <div className="animation-controls">
              <div className="avatar-selection">
                <h4>Select Avatar:</h4>
                <div className="avatar-images">
                  <img
                    src={xbotPic}
                    className={`bot-image ${bot === xbot ? "selected" : ""}`}
                    onClick={() => setBot(xbot)}
                    alt="Avatar 1: XBOT"
                  />
                  <img
                    src={ybotPic}
                    className={`bot-image ${bot === ybot ? "selected" : ""}`}
                    onClick={() => setBot(ybot)}
                    alt="Avatar 2: YBOT"
                  />
                </div>
              </div>
              <div className="slider-controls">
                <div className="slider-group">
                  <label>
                    Animation Speed: {Math.round(speed * 100) / 100}
                  </label>
                  <Slider
                    axis="x"
                    xmin={0.05}
                    xmax={0.5}
                    xstep={0.01}
                    x={speed}
                    onChange={({ x }) => setSpeed(x)}
                    className="w-100"
                  />
                </div>
                <div className="slider-group">
                  <label>Pause time: {pause} ms</label>
                  <Slider
                    axis="x"
                    xmin={0}
                    xmax={2000}
                    xstep={100}
                    x={pause}
                    onChange={({ x }) => setPause(x)}
                    className="w-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="control-panel">
          <div className="language-selector">
            <label htmlFor="language">Detection Language:</label>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              disabled={isDetecting}
            >
              <option value="ASL">ASL</option>
              <option value="ISL">ISL</option>
            </select>
          </div>

          <div className="action-buttons">
            {!isDetecting ? (
              <button
                className="action-button start-button"
                onClick={startDetection}
              >
                <i className="fas fa-play"></i> Start Detection
              </button>
            ) : (
              <button
                className="action-button stop-button"
                onClick={stopDetection}
              >
                <i className="fas fa-stop"></i> Stop Detection
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detect;
