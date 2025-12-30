import React from 'react';

const projects = [
  {
    title: "Portfolio Website",
    desc: "A personal digital portfolio built with React and AI integration to showcase my skills and education.",
    tags: ["React", "Vite", "CSS"],
    color: "var(--primary)"
  },
  {
    title: "Academic Mini Projects",
    desc: "Various Computer Science Engineering based internal projects focusing on algorithms and problem solving.",
    tags: ["CSE", "Algorithms", "Logic"],
    color: "var(--secondary)"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <h2>My <span className="text-gradient">Projects</span></h2>
        <p>Highlights of my academic and personal development journey.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <div key={idx} className="project-card glass-panel">
            <div className="card-glow" style={{ background: project.color }}></div>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="tags">
              {project.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            {/* <button className="card-btn">View Details →</button> */}
          </div>
        ))}
      </div>

      <style>{`
        .projects-section {
          padding: 6rem 0;
        }
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .section-header h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .section-header p {
          color: var(--text-muted);
        }
        
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 900px;
          margin: 0 auto;
        }
        
        .project-card {
          padding: 2rem;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .project-card:hover {
          transform: translateY(-5px);
        }
        
        .card-glow {
          position: absolute;
          top: -50px;
          right: -50px;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          filter: blur(50px);
          opacity: 0.5;
        }
        
        .project-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .project-card p {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }
        
        .tags {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .tag {
          font-size: 0.8rem;
          padding: 0.3rem 0.8rem;
          background: rgba(255,255,255,0.05);
          border-radius: 20px;
          color: var(--text-main);
        }
        
        .card-btn {
          align-self: flex-start;
          color: var(--primary);
          font-weight: 600;
          font-size: 0.9rem;
        }
      `}</style>
    </section>
  );
};

export default Projects;
