import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Nauman transformed my entire approach to boxing. His understanding of ring IQ and elite conditioning is unmatched.",
      author: "Elite Amateur Prospect",
    },
    {
      quote: "Training under a decade-long undefeated champion gave me the mental edge I needed to win nationals.",
      author: "National Medalist",
    },
    {
      quote: "The tactical breakdowns and high-altitude conditioning camps completely elevated my stamina.",
      author: "Professional Boxer",
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="testimonials">
      <h2 className="section-title">Testimonials</h2>
      
      <div className="carousel-container" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', minHeight: '200px' }}>
        {testimonials.map((test, index) => (
          <div 
            key={index}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              opacity: index === currentIndex ? 1 : 0,
              transform: index === currentIndex ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
              pointerEvents: index === currentIndex ? 'auto' : 'none'
            }}
          >
            <i className="fas fa-quote-left" style={{ fontSize: '3rem', color: 'var(--accent-color)', opacity: 0.3, marginBottom: '1rem' }}></i>
            <p style={{ fontSize: '1.5rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.6', fontWeight: '300' }}>"{test.quote}"</p>
            <h4 style={{ color: 'var(--accent-color)', letterSpacing: '4px', fontSize: '1rem' }}>- {test.author}</h4>
          </div>
        ))}
      </div>
      
      <div className="carousel-dots" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '4rem' }}>
        {testimonials.map((_, index) => (
          <button 
            key={index}
            onClick={() => setCurrentIndex(index)}
            style={{
              width: index === currentIndex ? '30px' : '10px',
              height: '10px',
              borderRadius: '5px',
              backgroundColor: index === currentIndex ? 'var(--accent-color)' : 'rgba(255,255,255,0.2)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.4s ease'
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
