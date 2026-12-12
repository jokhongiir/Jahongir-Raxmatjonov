import React, { useEffect, useRef, useState } from 'react';
import './Projects.css';
import eduerp from '../../assets/eduerp.png';
import cbts from '../../assets/cbts.png';
import levelcheck from '../../assets/levelcheck.png';
import staffms from '../../assets/staffms.png';

const Projects = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projectsData = [
    {
      id: 1,
      title: "EduERP",
      windowTitle: "eduerp — management.tsx",
      badge: "Education ERP",
      description: "Comprehensive management system built for educational centers: groups, student tracking, financial reports, and scheduling.",
      image: eduerp,
      liveUrl: "https://eduerp.uz",
      tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"]
    },
    {
      id: 2,
      title: "Intellect Academy CBT",
      windowTitle: "intellect — cbt-mock.ts",
      badge: "IELTS Mock",
      description: "Computer Based Testing platform: real-time IELTS mock examinations for students with automated evaluation and scoring.",
      image: cbts,
      liveUrl: "https://intellect-academy-cbt-system.vercel.app/",
      tags: ["React", "Vite", "Supabase", "Tailwind CSS"]
    },
    {
      id: 3,
      title: "StaffMS",
      windowTitle: "staffms — attendance.ts",
      badge: "Staff Management",
      description: "Specialized corporate administration system designed for tracking staff attendance, workflow supervision, and personnel management.",
      image: staffms,
      liveUrl: "https://staff-ms-project.vercel.app/",
      tags: ["React", "Node.js", "Express", "PostgreSQL"]
    },
    {
      id: 4,
      title: "Level Check System",
      windowTitle: "intellect — levelcheck.tsx",
      badge: "Multi-Subject Testing",
      description: "Proficiency testing platform to assess student levels across Beginner, Elementary, Pre-Intermediate, Intermediate, as well as Russian and Arabic languages.",
      image: levelcheck,
      liveUrl: "https://intellect-academy-level-check-syste.vercel.app/student-login",
      tags: ["React", "TypeScript", "Supabase", "Tailwind CSS"]
    }
  ];

  return (
    <section 
      className={`projects-section ${isVisible ? 'is-visible' : ''}`} 
      id="projects"
      ref={sectionRef}
    >
      <div className="projects-container">
        {/* Section Header */}
        <div className="projects-header projects-anim-1">
          <span className="projects-number">04 — PROJECTS</span>
          <h2 className="projects-title">
            Featured <span className="highlight">Works</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div 
              className={`project-card projects-anim-${index + 2}`} 
              key={project.id}
            >
              {/* Window Header */}
              <div className="project-window-header">
                <div className="window-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="window-title">{project.windowTitle}</span>
                <span className="project-badge">{project.badge}</span>
              </div>

              {/* Project Image Preview */}
              <div className="project-image-container">
                <img src={project.image} alt={`${project.title} — ${project.badge} interface`} loading="lazy" decoding="async" className="project-img" />
                <div className="project-overlay">
                  <a href={project.liveUrl} aria-label={`View ${project.title} project`} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                    <span>View Project</span>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Window Body */}
              <div className="project-window-body">
                <h3 className="project-name">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span className="project-tag" key={tagIndex}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;