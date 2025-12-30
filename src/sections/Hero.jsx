import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Hi, I'm <span className="text-gradient">S. Kishore Kumar</span>.<br />
          <span className="highlight">Future Software Developer</span>.
        </h1>
        <p className="hero-subtitle">
          Aspiring Computer Science Engineer focused on building innovative software solutions and emerging technologies.
          <br />
          Ask my <strong>AI Digital Twin</strong> about my education and skills.
        </p>

        <div className="hero-actions">
          <button className="glow-btn">View Projects</button>
          <button className="outline-btn">Contact Me</button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="glass-card float-anim">
          <div className="code-snippet">
            <span className="code-line"><span className="kwd">const</span> engineer = {'{'}</span>
            <span className="code-line">  name: <span className="str">'Kishore Kumar'</span>,</span>
            <span className="code-line">  degree: <span className="str">'B.E. CSE'</span>,</span>
            <span className="code-line">  passion: <span className="str">'Innovation'</span></span>
            <span className="code-line">{'}'};</span>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 80vh;
          padding: 2rem 0;
        }
        .hero-content {
          flex: 1;
        }
        .hero-title {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }
        .highlight {
          position: relative;
          z-index: 1;
          font-size: 0.9em; 
        }
        .highlight::after {
          content: '';
          position: absolute;
          bottom: 5px;
          left: 0;
          width: 100%;
          height: 10px;
          background: var(--primary);
          opacity: 0.3;
          z-index: -1;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-muted);
          margin-bottom: 2.5rem;
          max-width: 600px;
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
        }
        .outline-btn {
          padding: 0.8rem 1.5rem;
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-sm);
          color: var(--text-main);
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .outline-btn:hover {
          background: var(--glass-bg);
          border-color: var(--primary);
        }
        .hero-visual {
          flex: 1;
          display: flex;
          justify-content: center;
          position: relative;
        }
        .glass-card {
          background: var(--glass-bg);
          backdrop-filter: blur(10px);
          border: 1px solid var(--glass-border);
          padding: 2rem;
          border-radius: var(--radius-md);
          box-shadow: var(--glass-shadow);
          transform: rotate(-5deg);
        }
        .float-anim {
          animation: floatCard 6s ease-in-out infinite;
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-20px) rotate(-3deg); }
        }
        .code-snippet {
          font-family: 'Fira Code', monospace;
          color: var(--text-muted);
        }
        .code-line {
          display: block;
          margin-bottom: 0.5rem;
        }
        .kwd { color: var(--primary); }
        .str { color: var(--secondary); }
        
        @media (max-width: 768px) {
          .hero {
             flex-direction: column;
             text-align: center;
             justify-content: center;
          }
          .hero-content { margin-bottom: 3rem; }
          .hero-actions { justify-content: center; }
          .hero-visual { width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
