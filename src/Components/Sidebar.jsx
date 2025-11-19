import React from 'react';

export default function Sidebar({ onSignUpClick, chats = [], activeChatId, onSelectChat }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {/* Navigation Sections */}
        <nav className="sidebar-nav">
          {/* Chats Section */}
          <div className="nav-section">
            <div className="nav-section-header">
              <span className="nav-section-title">Chats</span>
            </div>
            <div className="nav-items">
              {chats.length === 0 ? (
                <div className="nav-item new-chat">
                  <svg className="nav-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span className="nav-item-text">Start your first chat</span>
                </div>
              ) : (
                chats.map((chat) => (
                  <button
                    key={chat.id}
                    className={`nav-item chat-item ${chat.id === activeChatId ? 'active-chat' : ''}`}
                    onClick={() => onSelectChat?.(chat.id)}
                  >
                    <svg className="nav-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                      <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    <span className="nav-item-text">{chat.name}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </nav>

        {/* Sign Up Section */}
        <div className="sidebar-signup">
          <div className="signup-illustration">
            <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
              <rect x="10" y="10" width="30" height="40" rx="2" fill="#9333EA" opacity="0.2"/>
              <rect x="45" y="15" width="30" height="40" rx="2" fill="#9333EA" opacity="0.3"/>
              <rect x="80" y="20" width="30" height="40" rx="2" fill="#9333EA" opacity="0.4"/>
            </svg>
          </div>
          <p className="signup-text">Sign up for free to save your chat history</p>
          <button className="signup-button" onClick={onSignUpClick}>
            Sign up
          </button>
        </div>
      </div>
    </aside>
  );
}

