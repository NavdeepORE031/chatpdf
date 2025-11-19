import React from 'react';

export default function PdfViewer({ file }) {
  if (!file) return null;

  return (
    <div className="pdf-viewer">
      <div className="pdf-header">
        <span>{file.name}</span>
        <div className="pdf-controls">
          <button title="Zoom out">-</button>
          <button title="Zoom in">+</button>
          <button title="Download">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v7M5 7l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 11v2h10v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
      <div className="pdf-frame">
        <iframe title={file.name} src={file.url} />
      </div>
      <div className="pdf-pagination">
        <button>‹</button>
        <span>1 of 1</span>
        <button>›</button>
      </div>
    </div>
  );
}


