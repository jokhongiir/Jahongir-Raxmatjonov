import React, { useEffect, useRef, useState } from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer 
      className={`footer-section ${isVisible ? 'is-visible' : ''}`}
      ref={footerRef}
    >
      <div className="footer-container">
        {/* Top Content: Brand & Navigation Links */}
        <div className="footer-top footer-anim-1">
          <div className="footer-brand">
            <span className="footer-logo-text">&lt;Jahongir /&gt;</span>
            <p className="footer-bio">
              Full-Stack Web Developer & Programming Instructor. Building scalable web apps and shaping the next generation of developers.
            </p>
          </div>

          <div className="footer-nav-groups">
            <div className="footer-nav-col">
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-links">
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-col-title">Socials</h4>
              <ul className="footer-links">
                <li><a href="https://github.com/jokhongiir" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href="https://t.me/jokhongiir" target="_blank" rel="noopener noreferrer">Telegram</a></li>
                <li><a href="https://www.linkedin.com/in/jahongir-raxmatjonov-5a5743342/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href="mailto:raxmatjonovjahongir5@gmail.com">Email</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="footer-divider footer-anim-2"></div>

        {/* Bottom Content: Copyright & System Status */}
        <div className="footer-bottom footer-anim-3">
          <p className="footer-copyright">
            © {currentYear} Jahongir Raxmatjonov. All rights reserved.
          </p>
          
          <div className="footer-status">
            <span className="status-dot"></span>
            <span className="status-text">All systems operational (UTC+5)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;