import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Section Header */}
        <div className="about-header">
          <span className="about-number">01 — ABOUT ME</span>
        </div>

        <div className="about-grid">
          {/* Left Content: Text & Feature Cards */}
          <div className="about-content">
            <h2 className="about-title">
              Taking products from idea to <br />
              <span className="highlight">production</span> seamlessly
            </h2>

            <p className="about-desc">
              I'm Jahongir Raxmatjonov — Full-Stack Developer. Half of my day is spent crafting pixel-perfect interfaces, and the other half building robust databases, APIs, and handling deployments. I believe code should be clean, well-tested, and maintainable for years to come.
            </p>

            <p className="about-desc">
              Experienced in building MVPs for startups, internal business systems, and high-performance dashboards. Speed, security, and scalable architecture always come first in every project I ship.
            </p>

            {/* Feature Cards Grid */}
            <div className="about-cards-grid">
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
          <div className="about-terminal-wrapper">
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
                <div className="term-line">
                  <span className="term-prompt">➜ ~</span> <span className="term-cmd">whoami</span>
                </div>
                <div className="term-output">jahongir-raxmatjonov</div>

                <div className="term-line">
                  <span className="term-prompt">➜ ~</span> <span className="term-cmd">cat focus.txt</span>
                </div>
                <div className="term-output">Frontend · Backend · DevOps</div>

                <div className="term-line">
                  <span className="term-prompt">➜ ~</span> <span className="term-cmd">location</span>
                </div>
                <div className="term-output">Tashkent, Uzbekistan · Remote</div>

                <div className="term-line">
                  <span className="term-prompt">➜ ~</span> <span className="term-cmd">status</span>
                </div>
                <div className="term-output success">available for freelance ✓</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;