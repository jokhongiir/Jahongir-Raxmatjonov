import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      {/* Background professional glow effects */}
      <div className="hero-glow-bg">
        <div className="glow-circle glow-1"></div>
        <div className="glow-circle glow-2"></div>
      </div>

      <div className="hero-container">
        <div className="hero-grid">
          {/* Left Content */}
          <div className="hero-content">
            <div className="status-badge">
              <span className="status-dot"></span> Open to new projects
            </div>

            <h1 className="hero-title">
              Jahongir <br />
              <span className="highlight">Raxmatjonov</span>
            </h1>

            <p className="hero-desc">
              Full-Stack Developer. From frontend to backend — building clean architecture, fast interfaces, and scalable APIs.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                View Projects
                <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a href="#contact" className="btn-secondary">Get in Touch</a>
            </div>
          </div>

          {/* Right Content: MacBook Code Window */}
          <div className="hero-laptop">
            <div className="code-window">
              <div className="window-header">
                <div className="window-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="window-title">developer.ts</span>
                <span className="window-badge">TS</span>
              </div>
              <div className="window-body">
                <pre>
                  <code>
                    <span className="comment">// hello, my stack</span>{'\n'}
                    <span className="keyword">const</span> <span className="variable">jahongir</span>: <span className="type">Developer</span> = {'{\n'}
                    {'  '}name: <span className="string">"Jahongir Raxmatjonov"</span>,{'\n'}
                    {'  '}role: <span className="string">"Full-Stack Developer"</span>,{'\n'}
                    {'  '}stack: [<span className="string">"React"</span>, <span className="string">"TypeScript"</span>, <span className="string">"Node"</span>],{'\n'}
                    {'  '}experience: <span className="number">4</span>,{'\n'}
                    {'  '}ship: () =&gt; <span className="string">"clean, fast, scalable"</span>,{'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>
            </div>
            
            <div className="laptop-base">
              <div className="laptop-notch"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;