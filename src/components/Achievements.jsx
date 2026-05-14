import React, { useState } from 'react';
import Tilt from 'react-parallax-tilt';

const Achievements = () => {
  const [filter, setFilter] = useState('all');

  const medals = [
    { category: 'international silver', iconClass: 'silver', title: 'Silver Medal', year: '2005', desc: 'AIBA World Boxing Championship (China)' },
    { category: 'international gold', iconClass: 'gold', title: 'Gold Medal', year: '2003', desc: 'South Asian Games (Islamabad, Pakistan)' },
    { category: 'international bronze', iconClass: 'bronze', title: 'Bronze Medal', year: '2002', desc: 'Asian Games (Busan, South Korea)' },
    { category: 'gold', iconClass: 'gold', title: 'National Champion', year: '1999 - 2009', desc: 'Undefeated Pakistan National Champion for a decade' },
    { category: 'international bronze', iconClass: 'bronze', title: 'Bronze Medal', year: '2004', desc: 'Green Hill International Tournament (Pakistan)' },
    { category: 'gold', iconClass: 'gold', title: 'Best Boxer Award', year: '2005', desc: 'National Boxing Championship' }
  ];

  const filteredMedals = medals.filter(medal => filter === 'all' || medal.category.includes(filter));

  return (
    <section id="achievements">
      <h2 className="section-title">Career Achievements</h2>
      
      <div className="filter-controls">
        <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
        <button className={`filter-btn ${filter === 'gold' ? 'active' : ''}`} onClick={() => setFilter('gold')}>Gold</button>
        <button className={`filter-btn ${filter === 'silver' ? 'active' : ''}`} onClick={() => setFilter('silver')}>Silver</button>
        <button className={`filter-btn ${filter === 'bronze' ? 'active' : ''}`} onClick={() => setFilter('bronze')}>Bronze</button>
        <button className={`filter-btn ${filter === 'international' ? 'active' : ''}`} onClick={() => setFilter('international')}>International</button>
      </div>

      <div className="medals-grid">
        {filteredMedals.map((medal, index) => (
          <Tilt key={index} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={2500} style={{ height: '100%' }}>
            <div className="medal-card" style={{ height: '100%' }}>
              <i className={`fas fa-medal medal-icon ${medal.iconClass}`}></i>
              <h3 className="medal-title">{medal.title}</h3>
              <div className="medal-year">{medal.year}</div>
              <p className="medal-desc">{medal.desc}</p>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
