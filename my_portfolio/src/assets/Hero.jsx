import { useEffect, useRef, useState } from 'react';
import './Hero.css';

function Hero() {
  const [mode, setMode] = useState('design');
  const videoRef = useRef(null);
  const videoSrc = mode === 'design' ? '/videos/bg2.mp4' : '/videos/bg.mp4';

  useEffect(() => {
    videoRef.current?.load();
  }, [videoSrc]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'design' ? 'dev' : 'design'));
  };

  return (
    <section className="hero">
      <video
        ref={videoRef}
        className="hero-video"
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        poster="/videos/bg-poster.jpg"
      />

      <div className="hero-logo">
        <svg className="hero-logo-icon" viewBox="0 0 14 14" fill="none">
          <path d="M0 7H14" stroke="white" strokeWidth="1.5" />
          <path d="M3.5 0.938L10.5 13.062" stroke="white" strokeWidth="1.5" />
          <path d="M10.5 0.938L3.5 13.062" stroke="white" strokeWidth="1.5" />
        </svg>
        <span>Saad Zaoual&trade;</span>
      </div>

      <button
        type="button"
        className="hero-btn hero-btn-dev"
        onClick={toggleMode}
      >
        <span className="hero-btn-icon">
          <svg viewBox="0 0 15 15" fill="none">
            <path
              d="M5.16667 6.72222L7.5 9.05556L9.83333 6.72222M7.5 14.5C3.63401 14.5 0.5 11.366 0.5 7.5C0.5 3.63401 3.63401 0.5 7.5 0.5C11.366 0.5 14.5 3.63401 14.5 7.5C14.5 11.366 11.366 14.5 7.5 14.5Z"
              stroke="white"
              strokeOpacity="0.6"
              strokeLinecap="square"
            />
          </svg>
        </span>
        {mode === 'design' ? 'Switch to DEV' : 'Switch to design'}
      </button>

      <div className="hero-stats">
        <div className="hero-stat">
          <span className="hero-stat-value">50+</span>
          <span className="hero-stat-label">[ Projects ]</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-value">5Y</span>
          <span className="hero-stat-label">[ Experience ]</span>
        </div>
      </div>

      <button type="button" className="hero-btn hero-btn-work">
        <span className="hero-btn-icon">
          <svg viewBox="0 0 15 15" fill="none">
            <path
              d="M5.167 6.722L7.5 9.056L9.833 6.722M7.5 14.5C3.634 14.5 0.5 11.366 0.5 7.5C0.5 3.634 3.634 0.5 7.5 0.5C11.366 0.5 14.5 3.634 14.5 7.5C14.5 11.366 11.366 14.5 7.5 14.5Z"
              stroke="white"
              strokeOpacity="0.6"
              strokeLinecap="square"
            />
          </svg>
        </span>
        See work
      </button>
    </section>
  );
}

export default Hero;
