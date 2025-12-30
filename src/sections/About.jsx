import React from 'react';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="about-content">
                <h2 className="section-title">About <span className="text-gradient">Me</span></h2>

                <div className="bio-card glass-panel">
                    <p>
                        Hello! I’m <strong>S. Kishore Kumar</strong>, currently pursuing my B.E. in Computer Science Engineering.
                        I have a strong interest in software development, web technologies, and artificial intelligence.
                        I am eager to learn, grow, and apply my technical skills to real-world projects.
                    </p>
                </div>

                <div className="about-grid">
                    <div className="info-card glass-panel">
                        <h3>🎓 Education</h3>
                        <div className="timeline-item">
                            <h4>B.E. Computer Science Engineering</h4>
                            <p>Annaimira College of Engineering and Technology</p>
                        </div>
                        <div className="timeline-item">
                            <h4>Higher Secondary Education</h4>
                            <p>Rathinagiri Bageeradhan Matriculation Higher Secondary School</p>
                        </div>
                    </div>

                    <div className="info-card glass-panel">
                        <h3>💻 Skills</h3>
                        <ul className="skills-list">
                            <li>Programming Fundamentals</li>
                            <li>Web Development (HTML, CSS, JS)</li>
                            <li>Problem Solving</li>
                            <li>Basics of Computer Science</li>
                            <li>Learning AI & Emerging Tech</li>
                        </ul>
                    </div>
                </div>
            </div>

            <style>{`
        .about-section {
          padding: 6rem 0;
        }
        .section-title {
          font-size: 2.5rem;
          margin-bottom: 2rem;
          text-align: center;
        }
        .bio-card {
           padding: 2rem;
           margin-bottom: 2rem;
           font-size: 1.1rem;
           line-height: 1.8;
           color: var(--text-muted);
           max-width: 800px;
           margin-inline: auto;
           text-align: center;
        }
        .bio-card strong {
          color: var(--text-main);
        }
        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .info-card {
          padding: 2rem;
        }
        .info-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          color: var(--primary);
        }
        .timeline-item {
          margin-bottom: 1.5rem;
          padding-left: 1rem;
          border-left: 2px solid var(--glass-border);
        }
        .timeline-item h4 {
           margin-bottom: 0.2rem;
           color: var(--text-main);
        }
        .timeline-item p {
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .skills-list {
          list-style: none;
        }
        .skills-list li {
          margin-bottom: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .skills-list li::before {
          content: '▹';
          color: var(--secondary);
        }
      `}</style>
        </section>
    );
};

export default About;
