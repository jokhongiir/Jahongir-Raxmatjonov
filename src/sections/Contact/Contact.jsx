import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Main Card Wrapper */}
        <div className="contact-card-wrapper">
          <div className="contact-header">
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
            <div className="contact-terminal">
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
                    <span className="json-brace">{'{'}</span>{'\n'}
                    {'  '}<span className="json-key">"email"</span>: {' '}
                    <a href="mailto:raxmatjonovjahongir5@gmail.com" className="json-link">
                      <span className="json-string">"raxmatjonovjahongir5@gmail.com"</span>
                    </a>,{'\n'}
                    
                    {'  '}<span className="json-key">"telegram"</span>: {' '}
                    <a href="https://t.me/jokhongiir" target="_blank" rel="noopener noreferrer" className="json-link">
                      <span className="json-string">"@jokhongiir"</span>
                    </a>,{'\n'}
                    {'  '}<span className="json-key">"instagram"</span>: {' '}
                    <a href="https://instagram.com/jokhongiir" target="_blank" rel="noopener noreferrer" className="json-link">
                      <span className="json-string">"@jokhongiir"</span>
                    </a>,{'\n'}
                    
                    {'  '}<span className="json-key">"github"</span>: {' '}
                    <a href="https://github.com/jokhongiir" target="_blank" rel="noopener noreferrer" className="json-link">
                      <span className="json-string">"github.com/jokhongiir"</span>
                    </a>,{'\n'}
                    
                    {'  '}<span className="json-key">"linkedin"</span>: {' '}
                    <a href="https://www.linkedin.com/in/jahongir-raxmatjonov-5a5743342/" target="_blank" rel="noopener noreferrer" className="json-link">
                      <span className="json-string">"in/Jahongir_Raxmatjonov"</span>
                    </a>,{'\n'}
                    
                    {'  '}<span className="json-key">"timezone"</span>: <span className="json-string">"UTC+5"</span>{'\n'}
                    <span className="json-brace">{'}'}</span>
                  </code>
                </pre>
              </div>
            </div>

            {/* Right Side: Action Buttons & Status */}
            <div className="contact-actions-wrapper">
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