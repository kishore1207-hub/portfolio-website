import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      {/* Animated Background */}
      <div className="bg-animation">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <Navbar />
      
      <main className="container">
        {children}
      </main>

      {/* Footer can go here */}
      <footer className="footer-glass">
        <div className="container">
          <p>© {new Date().getFullYear()} AI Portfolio. Built with React + Vite.</p>
        </div>
      </footer>

      <style>{`
        .layout {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
        }
        .bg-animation {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
        }
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.6;
          animation: float 20s infinite alternate;
        }
        .blob-1 {
          width: 50vw;
          height: 50vw;
          background: var(--primary);
          top: -10%;
          left: -10%;
          animation-delay: 0s;
        }
        .blob-2 {
          width: 40vw;
          height: 40vw;
          background: var(--secondary);
          bottom: -10%;
          right: -10%;
          animation-delay: -5s;
        }
        @keyframes float {
          0% { transform: translate(0, 0) rotate(0deg); }
          100% { transform: translate(50px, 50px) rotate(20deg); }
        }
        .footer-glass {
          margin-top: 4rem;
          padding: 2rem 0;
          border-top: 1px solid var(--glass-border);
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
};

export default Layout;
