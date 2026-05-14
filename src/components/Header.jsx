import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    setIsMenuOpen(false); // Close menu on click
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header>
      <div className="logo">NAUMAN<span>KARIM</span></div>
      
      <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav className={isMenuOpen ? 'active' : ''}>
        <ul>
          <li><a href="#home" onClick={(e) => handleScroll(e, '#home')}>Home</a></li>
          <li><a href="#skills" onClick={(e) => handleScroll(e, '#skills')}>Skills</a></li>
          <li><a href="#achievements" onClick={(e) => handleScroll(e, '#achievements')}>Achievements</a></li>
          <li><a href="#coaching" onClick={(e) => handleScroll(e, '#coaching')}>Coaching</a></li>
          <li><a href="#testimonials" onClick={(e) => handleScroll(e, '#testimonials')}>Testimonials</a></li>
          <li><a href="#tours" onClick={(e) => handleScroll(e, '#tours')}>Tours</a></li>
          <li><a href="#contact" onClick={(e) => handleScroll(e, '#contact')}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
