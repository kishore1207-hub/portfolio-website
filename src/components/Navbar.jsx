import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar glass-panel">
            <div className="container nav-content">
                <div className="logo">
                    AI<span className="text-highlight">.Dev</span>
                </div>

                <ul className="nav-links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

                <button className="glow-btn">Hire Me</button>
            </div>

            <style>{`
        .navbar {
          position: sticky;
          top: 20px;
          z-index: 100;
          margin: 20px auto;
          max-width: 90%;
          border-radius: 50px; /* Pill shape */
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
        }
        .logo {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-main);
        }
        .text-highlight {
          color: var(--primary);
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
        }
        .nav-links a {
          color: var(--text-muted);
          font-weight: 500;
          transition: color 0.3s;
        }
        .nav-links a:hover {
          color: var(--text-main);
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none; /* Simple mobile hide for now */
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
