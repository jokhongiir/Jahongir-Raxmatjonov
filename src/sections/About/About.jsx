import React, { useEffect, useRef, useState } from 'react';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Terminal yozilish bosqichlarini boshqarish uchun state'lar
  const [step, setStep] = useState(0);
  const [typedWhoami, setTypedWhoami] = useState('');
  const [showWhoamiOut, setShowWhoamiOut] = useState(false);

  const [typedFocus, setTypedFocus] = useState('');
  const [showFocusOut, setShowFocusOut] = useState(false);

  const [typedSkills, setTypedSkills] = useState('');
  const [showSkillsOut, setShowSkillsOut] = useState(false);

  const [typedTech, setTypedTech] = useState('');
  const [showTechOut, setShowTechOut] = useState(false);

  const [typedLocation, setTypedLocation] = useState('');
  const [showLocationOut, setShowLocationOut] = useState(false);

  const [typedStatus, setTypedStatus] = useState('');
  const [showStatusOut, setShowStatusOut] = useState(false);

  // Scroll kuzatuvchisi (Viewport'ga kirganda animatsiyani boshlash uchun)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Terminal tezkor harfma-harf yozilish logikasi (6 ta qadam)
  useEffect(() => {
    if (!isVisible) return;

    const targetWhoami = 'whoami';
    const targetFocus = 'cat focus.txt';
    const targetSkills = 'skills --list';
    const targetTech = 'cat tech.json';
    const targetLocation = 'location';
    const targetStatus = 'status';

    let timeout;

    if (step === 0) {
      let i = 0;
      const interval = setInterval(() => {
        if (i <= targetWhoami.length) {
          setTypedWhoami(targetWhoami.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
          timeout = setTimeout(() => {
            setShowWhoamiOut(true);
            setStep(1);
          }, 120);
        }
      }, 25);
      return () => { clearInterval(interval); clearTimeout(timeout); };
    }

    if (step === 1) {
      let i = 0;
      timeout = setTimeout(() => {
        const interval = setInterval(() => {
          if (i <= targetFocus.length) {
            setTypedFocus(targetFocus.slice(0, i));
            i++;
          } else {
            clearInterval(interval);
            timeout = setTimeout(() => {
              setShowFocusOut(true);
              setStep(2);
            }, 120);
          }
        }, 25);
      }, 150);
      return () => clearTimeout(timeout);
    }

    if (step === 2) {
      let i = 0;
      timeout = setTimeout(() => {
        const interval = setInterval(() => {
          if (i <= targetSkills.length) {
            setTypedSkills(targetSkills.slice(0, i));
            i++;
          } else {
            clearInterval(interval);
            timeout = setTimeout(() => {
              setShowSkillsOut(true);
              setStep(3);
            }, 120);
          }
        }, 25);
      }, 150);
      return () => clearTimeout(timeout);
    }

    if (step === 3) {
      let i = 0;
      timeout = setTimeout(() => {
        const interval = setInterval(() => {
          if (i <= targetTech.length) {
            setTypedTech(targetTech.slice(0, i));
            i++;
          } else {
            clearInterval(interval);
            timeout = setTimeout(() => {
              setShowTechOut(true);
              setStep(4);
            }, 120);
          }
        }, 25);
      }, 150);
      return () => clearTimeout(timeout);
    }

    if (step === 4) {
      let i = 0;
      timeout = setTimeout(() => {
        const interval = setInterval(() => {
          if (i <= targetLocation.length) {
            setTypedLocation(targetLocation.slice(0, i));
            i++;
          } else {
            clearInterval(interval);
            timeout = setTimeout(() => {
              setShowLocationOut(true);
              setStep(5);
            }, 120);
          }
        }, 25);
      }, 150);
      return () => clearTimeout(timeout);
    }

    if (step === 5) {
      let i = 0;
      timeout = setTimeout(() => {
        const interval = setInterval(() => {
          if (i <= targetStatus.length) {
            setTypedStatus(targetStatus.slice(0, i));
            i++;
          } else {
            clearInterval(interval);
            timeout = setTimeout(() => {
              setShowStatusOut(true);
            }, 120);
          }
        }, 25);
      }, 150);
      return () => clearTimeout(timeout);
    }
  }, [isVisible, step]);

  return (
    <section 
      className={`about-section ${isVisible ? 'is-visible' : ''}`} 
      id="about" 
      ref={sectionRef}
    >
      <div className="about-container">
        {/* Section Header */}
        <div className="about-header about-anim-1">
          <span className="about-number">02 — ABOUT ME</span>
        </div>

        <div className="about-grid">
          {/* Left Content: Text & Feature Cards */}
          <div className="about-content">
            <h2 className="about-title about-anim-2">
              Taking products from idea to <br />
              <span className="highlight">production</span> seamlessly
            </h2>

            <p className="about-desc about-anim-3">
              I'm Jahongir Raxmatjonov — Full-Stack Developer. Half of my day is spent crafting pixel-perfect interfaces, and the other half building robust databases, APIs, and handling deployments. I believe code should be clean, well-tested, and maintainable for years to come.
            </p>

            <p className="about-desc about-anim-4">
              Experienced in building MVPs for startups, internal business systems, and high-performance dashboards. Speed, security, and scalable architecture always come first in every project I ship.
            </p>

            {/* Feature Cards Grid */}
            <div className="about-cards-grid about-anim-5">
              <div className="about-card">
                <span className="card-dot"></span>
                <span>Clean & documented code</span>
              </div>
              <div className="about-card">
                <span className="card-dot"></span>
                <span>Responsive & accessible UI</span>
              </div>
              <div className="about-card">
                <span className="card-dot"></span>
                <span>REST / GraphQL API design</span>
              </div>
              <div className="about-card">
                <span className="card-dot"></span>
                <span>CI/CD & monitoring</span>
              </div>
            </div>
          </div>

          {/* Right Content: Terminal Window */}
          <div className="about-terminal-wrapper about-anim-6">
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="terminal-title">jahongir — zsh</span>
                <span className="window-badge">zsh</span>
              </div>

              <div className="terminal-body">
                {/* 1. whoami */}
                <div className="term-line">
                  <span className="term-prompt">➜ ~</span> 
                  <span className="term-cmd">{typedWhoami}</span>
                  {step === 0 && !showWhoamiOut && <span className="term-cursor"></span>}
                </div>
                {showWhoamiOut && <div className="term-output">jahongir-raxmatjonov</div>}

                {/* 2. cat focus.txt */}
                {showWhoamiOut && (
                  <>
                    <div className="term-line">
                      <span className="term-prompt">➜ ~</span> 
                      <span className="term-cmd">{typedFocus}</span>
                      {step === 1 && !showFocusOut && <span className="term-cursor"></span>}
                    </div>
                    {showFocusOut && <div className="term-output">Frontend · Backend · DevOps</div>}
                  </>
                )}

                {/* 3. skills --list */}
                {showFocusOut && (
                  <>
                    <div className="term-line">
                      <span className="term-prompt">➜ ~</span> 
                      <span className="term-cmd">{typedSkills}</span>
                      {step === 2 && !showSkillsOut && <span className="term-cursor"></span>}
                    </div>
                    {showSkillsOut && <div className="term-output">React, Node.js, TypeScript, Tailwind, Git</div>}
                  </>
                )}


                {/* 5. location */}
                {showTechOut && (
                  <>
                    <div className="term-line">
                      <span className="term-prompt">➜ ~</span> 
                      <span className="term-cmd">{typedLocation}</span>
                      {step === 4 && !showLocationOut && <span className="term-cursor"></span>}
                    </div>
                    {showLocationOut && <div className="term-output">Tashkent, Uzbekistan · Remote</div>}
                  </>
                )}

                {/* 6. status */}
                {showLocationOut && (
                  <>
                    <div className="term-line">
                      <span className="term-prompt">➜ ~</span> 
                      <span className="term-cmd">{typedStatus}</span>
                      {step === 5 && !showStatusOut && <span className="term-cursor"></span>}
                    </div>
                    {showStatusOut && <div className="term-output success">available for freelance ✓</div>}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;