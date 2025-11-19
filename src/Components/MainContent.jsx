import React, { useRef, useState } from 'react';
import PdfViewer from './PdfViewer';
import ChatPanel from './ChatPanel';

export default function MainContent({ currentChat, onFileUpload, chatSuggestions }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const showUploader = !currentChat;

  return (
    <main className="main-content">
      {showUploader ? (
        <div className="content-wrapper">
          <h1 className="main-heading">
            Chat with any <span className="purple-text">PDF</span>
          </h1>
          <p className="main-subheading">
            Join millions of students, researchers and professionals to instantly answer questions and understand research with AI.
          </p>

          <div className="handwritten-arrow">
            <svg className="arrow-svg" viewBox="0 0 200 100" fill="none">
              <path d="M180 20 Q190 30 185 40 Q180 50 175 45 Q170 40 165 35 Q160 30 155 25 Q150 20 145 25 Q140 30 135 35 Q130 40 125 45 Q120 50 115 45 Q110 40 105 35 Q100 30 95 25 Q90 20 85 25 Q80 30 75 35 Q70 40 65 45 Q60 50 55 45 Q50 40 45 35 Q40 30 35 25 Q30 20 25 25 Q20 30 15 35 Q10 40 5 45" 
                    stroke="#9333EA" 
                    strokeWidth="2.5" 
                    fill="none" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    style={{filter: 'drop-shadow(0 2px 4px rgba(147, 51, 234, 0.3))'}}/>
              <path d="M5 45 L15 40 L10 50 Z" fill="#9333EA"/>
            </svg>
            <span className="arrow-text">DRAG + DROP YOUR PDF FILE HERE</span>
          </div>

          <div 
            className={`drop-zone ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={openFileDialog}
          >
            <input
              type="file"
              accept="application/pdf"
              ref={fileInputRef}
              className="hidden-file-input"
              onChange={handleFileChange}
            />
            <div className="drop-zone-content">
              <svg className="upload-icon" width="64" height="64" viewBox="0 0 64 64" fill="none">
                <rect x="8" y="12" width="48" height="56" rx="4" stroke="#9333EA" strokeWidth="2" fill="none"/>
                <path d="M20 12v8h24v-8" stroke="#9333EA" strokeWidth="2" strokeLinecap="round"/>
                <path d="M32 28v16M24 36h16" stroke="#9333EA" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <p className="drop-zone-text">Click to upload, or drag PDF here</p>
            </div>
            
            <button className="upload-button" type="button">
              <span>Upload PDF</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 3v14M3 10h14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="dropdown-arrow">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <div className="workspace">
          <div className="workspace-viewer">
            <PdfViewer file={currentChat} />
          </div>
          <div className="workspace-chat">
            <ChatPanel file={currentChat} suggestions={chatSuggestions} />
          </div>
        </div>
      )}
    </main>
  );
}

