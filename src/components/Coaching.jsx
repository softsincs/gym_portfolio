import React, { useEffect, useRef } from 'react';

const Coaching = () => {
  const itemsRef = useRef([]);

  useEffect(() => {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.2 });

    itemsRef.current.forEach((item) => {
      if (item) {
        item.style.opacity = 0;
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(item);
      }
    });

    return () => fadeObserver.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

  return (
    <section id="coaching" style={{ backgroundColor: 'var(--card-bg)' }}>
      <h2 className="section-title">Coaching Legacy</h2>
      
      <div className="timeline">
        <div className="timeline-item left" ref={addToRefs}>
          <div className="timeline-content">
            <h3 className="timeline-year">Present</h3>
            <h4>National Head Coach</h4>
            <p>Guiding the next generation of elite Pakistani boxers, implementing modern training methodologies and high-performance strategies.</p>
          </div>
        </div>
        <div className="timeline-item right" ref={addToRefs}>
          <div className="timeline-content">
            <h3 className="timeline-year">2018</h3>
            <h4>High Performance Director</h4>
            <p>Appointed to oversee elite athlete development and restructure national training camps for international events.</p>
          </div>
        </div>
        <div className="timeline-item left" ref={addToRefs}>
          <div className="timeline-content">
            <h3 className="timeline-year">2014</h3>
            <h4>Senior Coaching Role</h4>
            <p>Transitioned into a senior coaching position, focusing on tactical analysis and conditioning for professional fighters.</p>
          </div>
        </div>
        <div className="timeline-item right" ref={addToRefs}>
          <div className="timeline-content">
            <h3 className="timeline-year">2010</h3>
            <h4>Assistant National Coach</h4>
            <p>Began coaching career, sharing a decade of ring experience and championship mentality with upcoming athletes.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coaching;
