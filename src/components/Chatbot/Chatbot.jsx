import React, { useState, useRef, useEffect } from 'react';
import { getBotResponse } from './chatLogic';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm Alex's AI. Ask me anything.", isBot: true }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage = { text: input, isBot: false };
        setMessages(prev => [...prev, userMessage]);
        setInput("");

        // Simulate thinking delay
        setTimeout(() => {
            const response = getBotResponse(input);
            setMessages(prev => [...prev, { text: response, isBot: true }]);
        }, 600);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <button
                className={`chat-toggle ${isOpen ? 'hidden' : ''}`}
                onClick={() => setIsOpen(true)}
            >
                <span>🤖</span>
            </button>

            {/* Chat Window */}
            <div className={`chat-window ${isOpen ? 'open' : ''}`}>
                <div className="chat-header">
                    <div className="chat-title">
                        <span className="status-dot"></span>
                        AI Assistant
                    </div>
                    <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
                </div>

                <div className="chat-messages">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`message ${msg.isBot ? 'bot' : 'user'}`}>
                            <div className="message-text" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-area">
                    <input
                        type="text"
                        placeholder="Ask about skills..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <button onClick={handleSend}>→</button>
                </div>
            </div>

            <style>{`
        .chat-toggle {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          font-size: 2rem;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          z-index: 1000;
          display: flex; /* Flex to center content */
          align-items: center; /* Vertical center */
          justify-content: center; /* Horizontal center */
        }
        .chat-toggle:hover {
          transform: scale(1.1);
        }
        .chat-toggle.hidden {
          transform: scale(0) rotate(180deg);
          pointer-events: none;
        }

        .chat-window {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 350px;
          height: 500px;
          background: rgba(20, 20, 25, 0.95);
          backdrop-filter: blur(15px);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 40px rgba(0,0,0,0.5);
          transform-origin: bottom right;
          transform: scale(0);
          opacity: 0;
          transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
          z-index: 1001;
          overflow: hidden;
        }
        .chat-window.open {
          transform: scale(1);
          opacity: 1;
        }

        .chat-header {
          padding: 1rem;
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .chat-title {
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .status-dot {
          width: 8px;
          height: 8px;
          background: #22c55e;
          border-radius: 50%;
          box-shadow: 0 0 5px #22c55e;
        }
        .close-btn {
          font-size: 1.5rem;
          color: var(--text-muted);
        }

        .chat-messages {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .message {
          max-width: 80%;
          padding: 0.8rem 1rem;
          border-radius: 12px;
          font-size: 0.95rem;
          line-height: 1.4;
        }
        .message.bot {
          align-self: flex-start;
          background: rgba(255,255,255,0.05);
          border-bottom-left-radius: 2px;
        }
        .message.user {
          align-self: flex-end;
          background: var(--primary);
          color: white;
          border-bottom-right-radius: 2px;
        }
        .message strong {
          color: var(--secondary);
          font-weight: 600;
        }

        .chat-input-area {
          padding: 1rem;
          border-top: 1px solid var(--glass-border);
          display: flex;
          gap: 0.5rem;
        }
        .chat-input-area input {
          flex: 1;
          background: rgba(0,0,0,0.2);
          border: 1px solid var(--glass-border);
          padding: 0.8rem;
          border-radius: var(--radius-sm);
          color: white;
          outline: none;
        }
        .chat-input-area input:focus {
          border-color: var(--primary);
        }
        .chat-input-area button {
          background: var(--primary);
          color: white;
          width: 40px;
          border-radius: var(--radius-sm);
          font-weight: bold;
        }
        @media (max-width: 480px) {
          .chat-window {
            width: calc(100% - 40px);
            right: 20px;
            bottom: 20px;
            height: 60vh;
          }
        }
      `}</style>
        </>
    );
};

export default Chatbot;
