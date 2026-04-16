import "../App.css";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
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
import { storyMap } from "../data/storyLibrary";

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { Button, Modal } from "react-bootstrap";
import { useKidMode } from "../Components/KidModeToggle";

import { baseURL } from "../Config/config";

function Video() {
  const { isKidMode } = useKidMode();
  const [text, setText] = useState("");
  const [bot, setBot] = useState(ybot);
  const [speed, setSpeed] = useState(0.1);
  const [pause, setPause] = useState(800);
  const [invalidId, setInvalidId] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [narration, setNarration] = useState("");
  const [learningFocus, setLearningFocus] = useState([]);
  const [moral, setMoral] = useState("");
  const [currentScript, setCurrentScript] = useState("");
  const [sourceType, setSourceType] = useState("");

  const params = useParams();

  const componentRef = useRef({});
  const { current: ref } = componentRef;
  const id = useRef(null);

  useEffect(() => {
    ref.flag = false;
    ref.pending = false;
    ref.animations = [];
    ref.characters = [];
    ref.processedText = "";

    ref.scene = new THREE.Scene();
    ref.scene.background = new THREE.Color(0xdddddd);

    const spotLight = new THREE.SpotLight(0xffffff, 2);
    spotLight.position.set(0, 5, 5);
    ref.scene.add(spotLight);

    ref.camera = new THREE.PerspectiveCamera(
      30,
      (window.innerWidth * 0.57) / (window.innerHeight - 70),
      0.1,
      1000
    );

    ref.renderer = new THREE.WebGLRenderer({ antialias: true });
    ref.renderer.setSize(window.innerWidth * 0.57, window.innerHeight - 70);
    document.getElementById("canvas").innerHTML = "";
    document.getElementById("canvas").appendChild(ref.renderer.domElement);

    ref.camera.position.z = 1.6;
    ref.camera.position.y = 1.4;

    const loader = new GLTFLoader();
    loader.load(
      bot,
      (gltf) => {
        gltf.scene.traverse((child) => {
          if (child.type === "SkinnedMesh") {
            child.frustumCulled = false;
          }
        });
        ref.avatar = gltf.scene;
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
          ref.processedText += ref.animations[0][1];
          setText(ref.processedText);
          ref.animations.shift();
        } else {
          for (let i = 0; i < ref.animations[0].length; ) {
            const [boneName, action, axis, limit, sign] = ref.animations[0][i];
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

  const resetPlayback = () => {
    speechSynthesis.cancel();
    ref.animations = [];
    ref.pending = false;
    ref.processedText = "";
    setText("");
  };

  const sign = (script) => {
    const upperText = script.toUpperCase();
    const strWords = upperText.split(" ");
    resetPlayback();

    for (const word of strWords) {
      if (words[word]) {
        ref.animations.push(["add-text", word + " "]);
        words[word](ref);
      } else {
        for (const [index, ch] of word.split("").entries()) {
          if (!alphabets[ch]) {
            continue;
          }
          if (index === word.length - 1) {
            ref.animations.push(["add-text", ch + " "]);
          } else {
            ref.animations.push(["add-text", ch]);
          }
          alphabets[ch](ref);
        }
      }
    }

    if (!ref.pending) {
      ref.pending = true;
      ref.animate();
    }
  };

  const speakText = (message) => {
    if (!message) {
      return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = isKidMode ? 0.8 : 1.0;
    utterance.pitch = isKidMode ? 1.4 : 1.0;
    utterance.volume = 0.9;
    speechSynthesis.speak(utterance);
  };

  const loadBuiltinStory = (storyId) => {
    const normalizedId = storyId.replace(/-builtin$/, "");
    const story = storyMap[normalizedId];

    if (!story) {
      setInvalidId(true);
      return;
    }

    setSourceType("Built-in ASL story");
    setTitle(story.title);
    setDesc(story.summary);
    setNarration(story.narration);
    setLearningFocus(story.learningFocus);
    setMoral(story.moral);
    setCurrentScript(story.aslScript);
    sign(story.aslScript);
  };

  const animateFromID = (forcedId) => {
    const videoID = forcedId || (id.current ? id.current.value : "");
    if (!videoID) {
      return;
    }

    id.current.value = videoID;

    if (videoID.endsWith("-builtin")) {
      loadBuiltinStory(videoID);
      return;
    }

    axios
      .get(`${baseURL}/videos/${videoID}`)
      .then((res) => {
        setSourceType("Remote video record");
        setTitle(res.data.title);
        setDesc(res.data.desc);
        setNarration(res.data.content);
        setLearningFocus([]);
        setMoral("");
        setCurrentScript(res.data.content);
        sign(res.data.content);
      })
      .catch((err) => {
        console.log(err);
        setInvalidId(true);
      });
  };

  // Loading from the route param is intentionally isolated to route changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (params.videoId) {
      animateFromID(params.videoId);
    }
  }, [params.videoId]);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-3">
          <label className="label-style">Story or Video ID</label>
          <input ref={id} placeholder="Enter an ID" className="w-100 input-style" />
          <button
            onClick={() => animateFromID()}
            className="btn btn-primary w-100 btn-style btn-start mb-3"
          >
            Start Playback
          </button>
          <hr />
          {title && (
            <div className="d-flex flex-column justify-content-center align-items-start mt-3">
              <label className="h3">{title}</label>
              <label className="mb-2 text-muted">{sourceType}</label>
              <p>{desc}</p>
              {learningFocus.length > 0 && (
                <p className="mb-2">
                  <strong>Learning focus:</strong> {learningFocus.join(", ")}
                </p>
              )}
              {moral && (
                <p className="mb-3">
                  <strong>Moral:</strong> {moral}
                </p>
              )}
              <div className="w-100">
                <label className="label-style mt-2">Narration</label>
                <textarea
                  rows={5}
                  value={narration}
                  className="w-100 input-style mt-2"
                  readOnly
                />
              </div>
              <div className="w-100">
                <label className="label-style mt-4">ASL Animation Script</label>
                <textarea
                  rows={4}
                  value={currentScript}
                  className="w-100 input-style mt-2"
                  readOnly
                />
              </div>
              <div className="w-100">
                <label className="label-style mt-4">Processed Text</label>
                <textarea
                  rows={6}
                  value={text}
                  className="w-100 input-style mt-2"
                  readOnly
                />
              </div>
              <button
                onClick={() => speakText(narration || currentScript)}
                className="btn btn-outline-primary w-100 mt-3"
              >
                Play Audio Narration
              </button>
              <button
                onClick={() => sign(currentScript)}
                className="btn btn-outline-success w-100 mt-2"
                disabled={!currentScript}
              >
                Replay ASL Animation
              </button>
              <Link to="/sign-kit/storybooks" className="btn btn-link mt-3 px-0">
                Back to Story Library
              </Link>
            </div>
          )}
        </div>
        <div className="col-md-7">
          <div id="canvas" />
        </div>
        <div className="col-md-2">
          <p className="bot-label">Select Avatar</p>
          <img
            src={xbotPic}
            className="bot-image col-md-11"
            onClick={() => setBot(xbot)}
            alt="Avatar 1: XBOT"
          />
          <img
            src={ybotPic}
            className="bot-image col-md-11"
            onClick={() => setBot(ybot)}
            alt="Avatar 2: YBOT"
          />
          <p className="label-style">
            Animation Speed: {Math.round(speed * 100) / 100}
          </p>
          <Slider
            axis="x"
            xmin={0.05}
            xmax={0.5}
            xstep={0.01}
            x={speed}
            onChange={({ x }) => setSpeed(x)}
            className="w-100"
          />
          <p className="label-style">Pause time: {pause} ms</p>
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
      <Modal show={invalidId} onHide={() => setInvalidId(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Invalid Story or Video ID</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          The selected item could not be loaded. Use a built-in story from the
          story library or enter a valid saved video ID.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => setInvalidId(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Video;
