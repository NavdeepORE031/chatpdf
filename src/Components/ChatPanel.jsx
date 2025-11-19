import React from 'react';

export default function ChatPanel({ file, suggestions = [] }) {
  return (
    <div className="chat-panel">
      <div className="chat-header">
        {file && (
          <div className="chat-file-meta">
            <span className="chat-file-name">{file.name}</span>
            <span className="chat-file-time">
              Uploaded {file.uploadedAt?.toLocaleDateString?.() ?? ''}
            </span>
          </div>
        )}
        <div>
          <p className="chat-greeting">Hey there, good to see you!</p>
          <p className="chat-summary">
            This report lists car service details based on purchase dates and kilometers
            driven.
          </p>
          <ul className="chat-bullets">
            <li>Tracks last service dates and kilometer readings</li>
            <li>Covers various car makes and models</li>
            <li>Highlights upcoming service schedules for owners</li>
          </ul>
          <p className="chat-summary">I&apos;ve gone through the full report. Ready to chat about your car services?</p>
        </div>
      </div>

      <div className="chat-suggestions">
        {suggestions.map((s, idx) => (
          <button key={idx}>{s}</button>
        ))}
      </div>

      <div className="chat-input-area">
        <div className="chat-input-wrapper">
          <input type="text" placeholder="Ask any question..." />
          
          <div className="chat-input-actions">
            <div className="chat-quality">
              
            </div>
            <div className="chat-icons">
              <button className="send-button" title="Send">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 15l12-6L3 3v4l7 2-7 2v4z" fill="#6b21a8"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


