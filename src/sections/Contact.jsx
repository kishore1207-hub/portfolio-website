import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container glass-panel">
        <div className="contact-info">
          <h2>Let's <span className="text-gradient">Connect</span></h2>
          <p>
            Have a project in mind? I'm always open to discussing new opportunities.
          </p>
          <div className="contact-meta">
            <div>
              <div>
                <strong>Email:</strong> kishorekumar052006@gmail.com
              </div>
              <div>
                <strong>Location:</strong> India
              </div>            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <input type="text" placeholder="Your Name" />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email" />
          </div>
          <div className="form-group">
            <textarea rows="4" placeholder="Message"></textarea>
          </div>
          <button className="glow-btn">Send Message</button>
        </form>
      </div>

      <style>{`
        .contact-section {
          padding: 6rem 0;
          display: flex;
          justify-content: center;
        }
        .contact-container {
          display: flex;
          width: 100%;
          max-width: 900px;
          overflow: hidden;
        }
        .contact-info {
          flex: 1;
          padding: 3rem;
          background: rgba(255,255,255,0.02);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .contact-info h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .contact-info p {
          color: var(--text-muted);
          margin-bottom: 2rem;
        }
        .contact-meta {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          color: var(--text-main);
        }
        
        .contact-form {
          flex: 1.2;
          padding: 3rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .form-group input, 
        .form-group textarea {
          width: 100%;
          padding: 1rem;
          background: rgba(0,0,0,0.2);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-sm);
          color: white;
          font-family: inherit;
          outline: none;
          transition: border-color 0.3s;
        }
        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--primary);
        }
        
        @media (max-width: 768px) {
          .contact-container {
            flex-direction: column;
          }
          .contact-info, .contact-form {
            padding: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
