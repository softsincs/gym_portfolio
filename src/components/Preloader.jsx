import React, { useState, useEffect } from 'react';

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let interval;
    if (progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + Math.floor(Math.random() * 10) + 1;
          return next > 100 ? 100 : next;
        });
      }, 50);
    } else {
      setTimeout(() => {
        setIsVisible(false);
      }, 500); // Wait half a second at 100% before fading out
    }

    return () => clearInterval(interval);
  }, [progress]);

  if (!isVisible) return null;

  return (
    <div className={`preloader ${progress === 100 ? 'fade-out' : ''}`}>
      <div className="preloader-content">
        <div className="preloader-logo">NAUMAN<span>KARIM</span></div>
        <div className="preloader-progress">{progress}%</div>
        <div className="preloader-bar-container">
          <div className="preloader-bar" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
