import React, { useEffect, useRef, useState } from 'react';
import './Skills.css';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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

  return (
    <section 
      className={`skills-section ${isVisible ? 'is-visible' : ''}`} 
      id="skills"
      ref={sectionRef}
    >
      <div className="skills-container">
        {/* Section Header */}
        <div className="skills-header skills-anim-1">
          <span className="skills-number">02 — SKILLS</span>
          <h2 className="skills-title">
            Technologies & Tools <br />
            <span className="highlight">I work with daily</span>
          </h2>
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-grid">
          {/* Frontend Card */}
          <div className="skill-card skills-anim-2">
            <h3 className="skill-category-title">Frontend & Frameworks</h3>
            <div className="skill-tags">
              <span className="skill-tag">HTML5</span>
              <span className="skill-tag">CSS3</span>
              <span className="skill-tag">JavaScript (ES6+)</span>
              <span className="skill-tag">TypeScript</span>
              <span className="skill-tag">React</span>
              <span className="skill-tag">Vite</span>
              <span className="skill-tag">Next.js</span>
              <span className="skill-tag">Vue.js</span>
              <span className="skill-tag">Angular</span>
              <span className="skill-tag">Svelte</span>
              <span className="skill-tag">Tailwind CSS</span>
              <span className="skill-tag">Bootstrap</span>
              <span className="skill-tag">Zustand</span>
              <span className="skill-tag">Redux Toolkit</span>
              <span className="skill-tag">Framer Motion</span>
              <span className="skill-tag">Figma</span>
            </div>
          </div>

          {/* Backend Card */}
          <div className="skill-card skills-anim-3">
            <h3 className="skill-category-title">Backend & Databases</h3>
            <div className="skill-tags">
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">Express.js</span>
              <span className="skill-tag">NestJS</span>
              <span className="skill-tag">Python</span>
              <span className="skill-tag">C++</span>
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">PostgreSQL</span>
              <span className="skill-tag">MySQL</span>
              <span className="skill-tag">Supabase</span>
              <span className="skill-tag">Firebase</span>
              <span className="skill-tag">Prisma ORM</span>
              <span className="skill-tag">Redis</span>
              <span className="skill-tag">REST API</span>
              <span className="skill-tag">GraphQL</span>
            </div>
          </div>

          {/* Tooling & DevOps Card */}
          <div className="skill-card skills-anim-4">
            <h3 className="skill-category-title">Tooling & DevOps</h3>
            <div className="skill-tags">
              <span className="skill-tag">Git</span>
              <span className="skill-tag">GitHub</span>
              <span className="skill-tag">GitHub Actions</span>
              <span className="skill-tag">Docker</span>
              <span className="skill-tag">Linux</span>
              <span className="skill-tag">Nginx</span>
              <span className="skill-tag">Vercel</span>
              <span className="skill-tag">Netlify</span>
              <span className="skill-tag">Postman</span>
              <span className="skill-tag">Vitest</span>
              <span className="skill-tag">Jest</span>
              <span className="skill-tag">Webpack</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;