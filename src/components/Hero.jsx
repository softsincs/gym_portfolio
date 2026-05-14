import React, { useEffect, useRef, useState } from 'react';

const StatCounter = ({ target, label, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        const speed = 200;
        const inc = target / speed;

        const updateCount = (current) => {
          if (current < target) {
            const next = Math.ceil(current + inc);
            setCount(next > target ? target : next);
            setTimeout(() => updateCount(next), 20);
          } else {
            setCount(target);
          }
        };

        updateCount(0);
        observer.disconnect();
      }
    });

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) observer.unobserve(counterRef.current);
    };
  }, [target, hasAnimated]);

  return (
    <div className="stat-item" ref={counterRef}>
      <div className="stat-number">
        <span className="counter">{count}</span>
        <span className="stat-plus">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const Hero = () => {
  return (
    <section id="home" className="hero" style={{ backgroundImage: "url('/hero-bg.png')" }}>
      <div className="hero-content">
        <h1 className="hero-title">UNDEFEATED SPIRIT</h1>
        <h2 className="hero-subtitle">Nauman Karim</h2>
        <div className="stats-container">
          <StatCounter target={10} label="Years National Champion" />
          <StatCounter target={15} suffix="+" label="Elite Medals" />
          <StatCounter target={12} suffix="+" label="Years Coaching" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
