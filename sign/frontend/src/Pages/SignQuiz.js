import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useKidMode } from '../Components/KidModeToggle';
import '../css/KidMode.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const SignQuiz = () => {
  const { isKidMode } = useKidMode();
  const [currentLetter, setCurrentLetter] = useState('');
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [level, setLevel] = useState('easy');
  const [quizActive, setQuizActive] = useState(false);
  const [detectedChar, setDetectedChar] = useState('');
  const [timeLeft, setTimeLeft] = useState(10);

  const levels = {
    easy: ['A', 'B', 'C', 'D', 'E'],
    medium: ['F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'],
    hard: ['N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
  };

  const words = ['HOME', 'YOU', 'TIME', 'PERSON']; // From existing words.js

  useEffect(() => {
    if (quizActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endTurn();
    }
  }, [timeLeft, quizActive]);

  useEffect(() => {
    // Simulate ML detection (integrate with real Detect.js API)
    if (quizActive) {
      const interval = setInterval(() => {
        const randomChar = levels[level][Math.floor(Math.random() * levels[level].length)];
        setDetectedChar(randomChar);
        checkAnswer(randomChar);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [quizActive, level]);

  const startQuiz = () => {
    setQuizActive(true);
    nextQuestion();
    setStars(0);
    setScore(0);
  };

  const nextQuestion = () => {
    const letters = level === 'words' ? words : levels[level];
    const randomItem = letters[Math.floor(Math.random() * letters.length)];
    setCurrentLetter(randomItem);
    setTimeLeft(10);
    setDetectedChar('');
    setFeedback('');
  };

  const checkAnswer = (detected) => {
    if (detected === currentLetter) {
      const newScore = score + 1;
      const newStars = stars + 1;
      setScore(newScore);
      setStars(newStars);
      setFeedback('🎉 Great job! Super sign! ⭐');
      speakFeedback('Great job! Perfect sign!');
      
      // Level up after 5 stars
      if (newStars % 5 === 0) {
        const levelOrder = ['easy', 'medium', 'hard'];
        const currentIndex = levelOrder.indexOf(level);
        if (currentIndex < levelOrder.length - 1) {
          setLevel(levelOrder[currentIndex + 1]);
          speakFeedback(`Amazing! Now level ${levelOrder[currentIndex + 1].toUpperCase()}!`);
        }
      }
    } else {
      setFeedback(`Try again! Show ${currentLetter} 👋✨`);
      speakFeedback(`Try showing the sign for ${currentLetter}`);
    }
  };

  const endTurn = () => {
    setFeedback('Time up! Next question! ⏰');
    speakFeedback('Next question!');
    setTimeout(nextQuestion, 1500);
  };

  const speakFeedback = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = isKidMode ? 0.8 : 1;
    utterance.pitch = isKidMode ? 1.5 : 1; // Higher pitch for kids
    speechSynthesis.speak(utterance);
  };

  const resetQuiz = () => {
    setQuizActive(false);
    setScore(0);
    setStars(0);
    setLevel('easy');
    setCurrentLetter('');
    speechSynthesis.cancel();
  };

  const StarDisplay = () => (
    <div className="stars-display d-flex justify-content-center mb-4">
      {Array(stars).fill().map((_, i) => (
        <span key={i} className={`star fs-1 ${isKidMode ? 'bounce' : ''}`} role="img" aria-label="star">⭐</span>
      ))}
    </div>
  );

  return (
    <div className="container-fluid p-5 min-vh-100" style={{
      background: isKidMode ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f8f9fa'
    }}>
      <div className="row">
        <div className="col-12 text-center mb-5">
          <h1 className={`display-2 fw-bold ${isKidMode ? 'bounce text-warning' : ''}`}>
            🎮 Sign Language Quiz Game ✨
          </h1>
          <p className={`lead fs-3 fw-bold ${isKidMode ? 'text-light' : ''}`}>
            Show the sign → Get stars → Become a Sign Master! 🏆
          </p>
          
          <div className="level-info mb-4">
            <span className={`badge fs-4 px-4 py-3 ${isKidMode ? 'bg-warning kid-toggle-btn' : 'bg-primary'}`}>
              Level: {level.toUpperCase()} | Score: {score} ⭐ {stars} stars
            </span>
          </div>

          <StarDisplay />
        </div>
      </div>

      {quizActive ? (
        <div className="row justify-content-center">
          <div className="col-lg-6 text-center">
            <div className={`target-letter display-1 mb-5 p-5 rounded-circle mx-auto ${isKidMode ? 'kid-mode-active shadow-lg' : 'bg-light shadow'}`} 
                 style={{ width: '250px', height: '250px', lineHeight: '250px', fontSize: '6rem' }}>
              {currentLetter}
            </div>
            
            <div className="timer-circle mb-4 mx-auto" style={{
              width: '150px', height: '150px', borderRadius: '50%',
              background: `conic-gradient(#4ecdc4 0deg ${360 - (timeLeft * 36)}deg, #ff6b6b ${360 - (timeLeft * 36)}deg 360deg)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold', color: 'white'
            }}>
              {timeLeft}
            </div>

            <div className={`alert fs-3 p-4 rounded-4 mb-5 ${isKidMode ? 'kid-mode-active shadow-lg' : 'shadow'}`}>
              {feedback || 'Show the sign for the BIG LETTER! 👋✨'}
            </div>

            <div className="detected-info mb-4">
              <h3 className={`fs-2 ${detectedChar === currentLetter ? 'text-success' : 'text-warning'}`}>
                Detected: {detectedChar || '?'} 
                {detectedChar === currentLetter && ' ✅'}
              </h3>
            </div>
          </div>
        </div>
      ) : (
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <div className={`start-card p-5 mb-5 shadow-lg rounded-4 ${isKidMode ? 'kid-mode-active' : 'bg-light'}`}>
              <h2 className="mb-4">Choose your adventure! 🎉</h2>
              <div className="row g-3">
                <div className="col-md-4">
                  <button className={`btn w-100 py-4 fs-4 ${isKidMode ? 'kid-toggle-btn bounce' : 'btn-success'}`} onClick={() => setLevel('easy')}>
                    🅰️ Easy (A-E)
                  </button>
                </div>
                <div className="col-md-4">
                  <button className={`btn w-100 py-4 fs-4 ${isKidMode ? 'kid-toggle-btn bounce' : 'btn-warning'}`} onClick={() => setLevel('medium')}>
                    🅵 Medium (F-M)
                  </button>
                </div>
                <div className="col-md-4">
                  <button className={`btn w-100 py-4 fs-4 ${isKidMode ? 'kid-toggle-btn bounce' : 'btn-danger'}`} onClick={() => setLevel('hard')}>
                    🅽 Hard (N-Z)
                  </button>
                </div>
              </div>
              <button className={`btn w-100 mt-4 py-4 fs-2 fw-bold ${isKidMode ? 'kid-toggle-btn bounce' : 'btn-primary'}`} onClick={startQuiz}>
                🚀 Start Quiz Adventure!
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="row justify-content-center mt-5">
        <button className={`btn px-5 py-3 fs-4 ${isKidMode ? 'kid-toggle-btn' : 'btn-secondary'}`} onClick={resetQuiz}>
          🔄 New Game
        </button>
        <Link to="/sign-kit/home" className={`btn px-5 py-3 fs-4 ms-3 ${isKidMode ? 'kid-toggle-btn' : 'btn-outline-primary'}`}>
          🏠 Home
        </Link>
      </div>
    </div>
  );
};

export default SignQuiz;

