import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="social-links">
        <a href="https://www.instagram.com/reel/DUscrvHgJLW/?igsh=dDVkeDBvcHpud2dh" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
        <a href="https://www.facebook.com/share/r/1EW5GkSeGW/" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
        <a href="https://vt.tiktok.com/ZS9cAe9P1/" target="_blank" rel="noreferrer" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
      </div>
      <p className="footer-text">&copy; 2026 Nauman Karim. All Rights Reserved. | Designed & Developed by <span style={{color: 'var(--accent-color)'}}>Softsincs</span></p>
    </footer>
  );
};

export default Footer;
