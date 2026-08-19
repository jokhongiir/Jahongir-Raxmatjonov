import React, { useEffect, useRef, useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Terminal qatorlarini ketma-ket chiqarish uchun state
  const [displayedLines, setDisplayedLines] = useState(0);

  const jsonLines = [
    '<span class="json-brace">{</span>',
    '  <span class="json-key">"email"</span>: <a href="mailto:raxmatjonovjahongir5@gmail.com" class="json-link"><span class="json-string">"raxmatjonovjahongir5@gmail.com"</span></a>,',
    '  <span class="json-key">"telegram"</span>: <a href="https://t.me/jokhongiir" target="_blank" rel="noopener noreferrer" class="json-link"><span class="json-string">"@jokhongiir"</span></a>,',
    '  <span class="json-key">"instagram"</span>: <a href="https://instagram.com/jokhongiir" target="_blank" rel="noopener noreferrer" class="json-link"><span class="json-string">"@jokhongiir"</span></a>,',
    '  <span class="json-key">"github"</span>: <a href="https://github.com/jokhongiir" target="_blank" rel="noopener noreferrer" class="json-link"><span class="json-string">"github.com/jokhongiir"</span></a>,',
    '  <span class="json-key">"linkedin"</span>: <a href="https://www.linkedin.com/in/jahongir-raxmatjonov-5a5743342/" target="_blank" rel="noopener noreferrer" class="json-link"><span class="json-string">"in/Jahongir_Raxmatjonov"</span></a>,',
    '  <span class="json-key">"timezone"</span>: <span class="json-string">"UTC+5"</span>',
    '<span class="json-brace">}</span>'
  ];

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Matnlar sekin-asta yozilib chiqish logikasi (350ms - sekinroq tezlik)
  useEffect(() => {
    if (!isVisible) return;

    if (displayedLines < jsonLines.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(prev => prev + 1);
      }, 350); // Qatorlar chiqish vaqti uzaytirildi

      return () => clearTimeout(timer);
    }
  }, [isVisible, displayedLines]);

  return (
    <section 
      className={`contact-section ${isVisible ? 'is-visible' : ''}`} 
      id="contact"
      ref={sectionRef}
    >
      <div className="contact-container">
        {/* Main Card Wrapper */}
        <div className="contact-card-wrapper">
          <div className="contact-header contact-anim-1">
            <span className="contact-number">04 — CONTACT</span>
            <h2 className="contact-title">
              Let's build your next <span className="highlight">project together</span>?
            </h2>
            <p className="contact-desc">
              Send your idea over — I'll reply within 24 hours with a comprehensive solution plan.
            </p>
          </div>

          <div className="contact-grid">
            {/* Left Side: Clickable JSON Terminal */}
            <div className="contact-terminal contact-anim-2">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="terminal-title">contact.json</span>
                <span className="window-badge">JSON</span>
              </div>
              <div className="terminal-body">
                <pre>
                  <code>
                    {jsonLines.slice(0, displayedLines).map((line, index) => (
                      <div 
                        key={index} 
                        dangerouslySetInnerHTML={{ __html: line }}
                        style={{ margin: 0 }}
                      />
                    ))}
                    {displayedLines < jsonLines.length && (
                      <span className="term-cursor">|</span>
                    )}
                  </code>
                </pre>
              </div>
            </div>

            {/* Right Side: Action Buttons & Status */}
            <div className="contact-actions-wrapper contact-anim-3">
              <div className="contact-buttons">
                <a 
                  href="mailto:raxmatjonovjahongir5@gmail.com" 
                  className="btn-primary-contact"
                >
                  <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Send Email
                </a>
                <a 
                  href="https://t.me/jokhongiir" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-secondary-contact"
                >
                  <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Chat on Telegram
                </a>
              </div>
              <p className="contact-footer-note">
                Open for freelance opportunities and long-term contracts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;