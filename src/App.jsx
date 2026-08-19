import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import Projects from './sections/Projects/Projects';
import Contact from './sections/Contact/Contact';
import Footer from './components/Footer/Footer';
import './index.css';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Sahifaning haqiqiy o'lchamlarini aniq hisoblash
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY || document.documentElement.scrollTop;

      if (totalHeight > 0) {
        const progress = (currentScroll / totalHeight) * 100;
        setScrollProgress(progress);
      }

      if (currentScroll > 150) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Sahifa yuklanganda bir marta ishga tushirish

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="portfolio-wrapper">
      {/* Sahifa tepasidagi ko'k ilon (Scroll Progress Bar) */}
      <div 
        className="scroll-snake-bar" 
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Butun sahifa bo'ylab ishlaydigan yorug'lik shoulari */}
      <div className="global-glow-bg">
        <div className="glow-circle glow-1"></div>
        <div className="glow-circle glow-2"></div>
      </div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />

      {/* Scroll to Top Tugmasi */}
      <button 
        onClick={scrollToTop} 
        className={`scroll-to-top-btn ${showScrollTop ? 'visible' : ''}`}
        aria-label="Scroll to top"
        type="button"
      >
        <svg className="scroll-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* CSS uslublari */}
      <style>{`
        .scroll-snake-bar {
          position: fixed;
          top: 0;
          left: 0;
          height: 3.5px;
          background: linear-gradient(90deg, #38bdf8, #818cf8, #00f2fe, #38bdf8);
          background-size: 200% 100%;
          animation: snakeFlow 3s linear infinite;
          z-index: 9999999;
          box-shadow: 0 0 12px #38bdf8, 0 0 4px #38bdf8;
          transition: width 0.05s ease-out;
        }

        @keyframes snakeFlow {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }

        .scroll-to-top-btn {
          position: fixed !important;
          bottom: 30px !important;
          right: 30px !important;
          width: 48px !important;
          height: 48px !important;
          background-color: rgba(11, 15, 25, 0.9) !important;
          backdrop-filter: blur(12px) !important;
          -webkit-backdrop-filter: blur(12px) !important;
          border: 1px solid rgba(56, 189, 248, 0.4) !important;
          border-radius: 14px !important;
          color: #38bdf8 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer !important;
          z-index: 999999 !important;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7) !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
          
          opacity: 0 !important;
          visibility: hidden !important;
          transform: translateY(20px) !important;
        }

        .scroll-to-top-btn.visible {
          opacity: 1 !important;
          visibility: visible !important;
          transform: translateY(0) !important;
        }

        .scroll-to-top-btn:hover {
          background-color: #38bdf8 !important;
          color: #0b0f19 !important;
          border-color: #38bdf8 !important;
          transform: translateY(-5px) !important;
          box-shadow: 0 15px 35px rgba(56, 189, 248, 0.5) !important;
        }

        .scroll-icon {
          width: 22px;
          height: 22px;
        }

        @media (max-width: 768px) {
          .scroll-to-top-btn {
            bottom: 20px !important;
            right: 20px !important;
            width: 42px !important;
            height: 42px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;