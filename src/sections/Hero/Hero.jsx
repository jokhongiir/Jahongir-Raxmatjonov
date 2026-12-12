import React, { useState, useEffect } from "react";
import "./Hero.css";

const Hero = () => {
  const codeLines = [
    <span className="comment" key="l1">
      // Core Architecture & System Spec
    </span>,
    <span key="l2">
      <span className="keyword">import</span> &#123;{" "}
      <span className="type">Engineer</span>,{" "}
      <span className="type">Architecture</span> &#125;{" "}
      <span className="keyword">from</span>{" "}
      <span className="string">"@jahongir/core"</span>;
    </span>,
    <span key="l3"></span>,
    <span key="l4">
      <span className="keyword">const</span>{" "}
      <span className="variable">architect</span>:{" "}
      <span className="type">Engineer</span> ={" "}
      <span className="keyword">new</span>{" "}
      <span className="type">Engineer</span>(&#123;
    </span>,
    <span key="l5">
      {"  "}name: <span className="string">"Jahongir Raxmatjonov"</span>,
    </span>,
    <span key="l6">
      {"  "}specialization: <span className="string">"Full-Stack Systems"</span>
      ,
    </span>,
    <span key="l7">
      {"  "}stack: [<span className="string">"React"</span>,{" "}
      <span className="string">"TypeScript"</span>,{" "}
      <span className="string">"Node.js"</span>,{" "}
      <span className="string">"SQL"</span>,{" "}
      <span className="string">"SQLite"</span>,{" "}
      <span className="string">"MySQL"</span>,{" "}
      <span className="string">"Supabase"</span>],
    </span>,
    <span key="l8">
      {"  "}focus:{" "}
      <span className="string">"Scalability & High Performance"</span>,
    </span>,
    <span key="l9">&#125;);</span>,
    <span key="l10"></span>,
    <span key="l11">
      <span className="keyword">export async function</span>{" "}
      <span className="property">initializeApp</span>() &#123;
    </span>,
    <span key="l12">
      {"  "}
      <span className="keyword">await</span>{" "}
      <span className="variable">architect</span>.
      <span className="property">buildScalableSystems</span>();
    </span>,
    <span key="l13">
      {"  "}
      <span className="keyword">return</span>{" "}
      <span className="string">"Status: Production Ready"</span>;
    </span>,
    <span key="l14">&#125;</span>,
  ];

  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines < codeLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
      }, 140);
      return () => clearTimeout(timer);
    }
  }, [visibleLines, codeLines.length]);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-container">
        {/* Section Header Indicator */}
        <div className="hero-header-indicator hero-fade-in-1">
          <span className="hero-number">
            01 — FULL-STACK ARCHITECT & ENGINEER
          </span>
        </div>

        <div className="hero-grid">
          {/* Left Content */}
          <div className="hero-content">
            <div className="status-badge hero-fade-in-2">
              <span className="status-dot"></span> Available for elite projects
            </div>

            <h1 className="hero-title hero-fade-in-3">
              Hi, I'm <br />
              <span className="highlight">Jahongir Raxmatjonov</span>
            </h1>

            <p className="hero-desc hero-fade-in-4">
              I’m a full-stack web developer building education platforms, IELTS
              testing tools and staff dashboards with React, Node.js and PostgreSQL.
            </p>

            {/* <nav className="profile-languages" aria-label="Portfolio languages">
              <a href="/uz/" lang="uz" hrefLang="uz">O‘zbekcha</a>
              <a href="/ru/" lang="ru" hrefLang="ru">Русский</a>
            </nav> */}

            <div className="hero-actions hero-fade-in-5">
              <a href="#projects" className="btn-primary">
                Explore Projects
                <svg
                  className="btn-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
              <a href="#contact" className="btn-secondary">
                Let's Talk
              </a>
            </div>

            {/* Mini Metrics Bar */}
            <div className="hero-metrics-bar hero-fade-in-6">
              <div className="metric-item">
                <span className="metric-value">4+</span>
                <span className="metric-label">Years Experience</span>
              </div>
              <div className="metric-divider"></div>
              <div className="metric-item">
                <span className="metric-value">50+</span>
                <span className="metric-label">Projects Shipped</span>
              </div>
              <div className="metric-divider"></div>
              <div className="metric-item">
                <span className="metric-value">100%</span>
                <span className="metric-label">Code Quality</span>
              </div>
            </div>
          </div>

          {/* Right Content: Professional Code Editor Window */}
          <div className="hero-terminal-wrapper hero-fade-in-terminal">
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="terminal-title">system_architecture.ts</span>
                <span className="window-badge">TS</span>
              </div>
              <div className="terminal-body">
                <div className="code-editor-layout">
                  {/* Qator raqamlari */}
                  <div className="line-numbers">
                    {codeLines.map((_, i) => (
                      <span
                        key={i}
                        className={i < visibleLines ? "visible-line-num" : ""}
                      >
                        {i + 1}
                      </span>
                    ))}
                  </div>
                  {/* Rangli kodlar bloki */}
                  <div className="code-content">
                    <pre>
                      <code>
                        {codeLines.slice(0, visibleLines).map((line, index) => (
                          <div key={index} className="code-line-row">
                            {line}
                          </div>
                        ))}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
