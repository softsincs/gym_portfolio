import React from 'react';
import Tilt from 'react-parallax-tilt';

const Tours = () => {
  return (
    <section id="tours">
      <h2 className="section-title">Training Tours</h2>
      
      <div className="tours-grid">
        <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000}>
          <div className="tour-card" style={{ height: '100%' }}>
            <h3>KAZAKHSTAN CAMP</h3>
            <p>Elite high-altitude conditioning and sparring with top central Asian technical boxers.</p>
          </div>
        </Tilt>
        <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000}>
          <div className="tour-card" style={{ height: '100%' }}>
            <h3>CUBA INTENSIVE</h3>
            <p>Mastering footwork, rhythm, and the legendary Cuban defensive style under world-class coaches.</p>
          </div>
        </Tilt>
        <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000}>
          <div className="tour-card" style={{ height: '100%' }}>
            <h3>UK CIRCUIT</h3>
            <p>Professional sparring camps focused on aggressive pro-style tactics and stamina building.</p>
          </div>
        </Tilt>
        <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000}>
          <div className="tour-card" style={{ height: '100%' }}>
            <h3>THAILAND CONDITIONING</h3>
            <p>Intense heat and humidity training aimed at extreme weight management and cardiovascular endurance.</p>
          </div>
        </Tilt>
      </div>
    </section>
  );
};

export default Tours;
