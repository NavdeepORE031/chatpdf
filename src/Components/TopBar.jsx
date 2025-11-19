import React, { useRef } from 'react';

export default function TopBar({ onSignUpClick, onUploadFile }) {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onUploadFile) {
      onUploadFile(file);
    }
  };

  return (
    <div className="top-bar">
      <div className="top-bar-left">
        <h2 className="top-bar-logo">ChatPDF</h2>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden-file-input"
          accept="application/pdf"
          onChange={handleChange}
        />
        <button className="upload-pdf-button" type="button" onClick={handleClick}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span>Upload PDF</span>
        </button>
      </div>
      <div className="top-bar-right">
        
        
        <button className="signup-nav-button" onClick={onSignUpClick}>
          Sign up
        </button>
      </div>
    </div>
  );
}

