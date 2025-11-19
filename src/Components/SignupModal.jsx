import React from 'react';

export default function SignupModal({
  isOpen,
  onClose,
  mode = 'signup',
  onSwitchMode,
}) {
  if (!isOpen) return null;

  const isSignUp = mode === 'signup';

  const footerText = isSignUp
    ? { question: 'Have an account already?', action: 'Sign in', nextMode: 'signin' }
    : { question: 'New to ChatPDF?', action: 'Sign up', nextMode: 'signup' };

  return (
    <div className="modal-overlay">
      <div className="signup-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-logo">
          <div className="modal-logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 4L6 10v12l10 6 10-6V10L16 4z"
                fill="#9333EA"
                opacity="0.9"
              />
            </svg>
          </div>
          <h3>ChatPDF</h3>
        </div>

        <button className="google-button">
          <svg
            className="google-icon"
            width="18"
            height="18"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6 1.54 7.38 2.84l5.38-5.24C33.68 4.16 29.27 2 24 2 14.82 2 7.36 7.92 4.44 16.02l6.9 5.36C12.68 14.04 17.88 9.5 24 9.5z"
            />
            <path
              fill="#34A853"
              d="M46.08 24.56c0-1.64-.15-3.22-.38-4.74H24v9.02h12.44c-.54 2.74-2.16 5.07-4.58 6.64l7.16 5.56c4.2-3.88 7.06-9.64 7.06-16.48z"
            />
            <path
              fill="#4A90E2"
              d="M10.34 29.62a14.3 14.3 0 01-.74-4.62c0-1.6.28-3.14.74-4.62l-6.9-5.36A23.86 23.86 0 000 25c0 3.84.92 7.46 2.54 10.64l7.8-6.02z"
            />
            <path
              fill="#FBBC05"
              d="M24 47c6.27 0 11.52-2.06 15.36-5.6l-7.16-5.56c-1.98 1.33-4.52 2.12-8.2 2.12-6.12 0-11.32-4.54-12.66-10.46l-7.8 6.02C7.36 40.08 14.82 47 24 47z"
            />
          </svg>
          Continue with Google
        </button>

        <div className="divider">
          <span>or</span>
        </div>

        <div className="modal-form">
          <label>
            Email address
            <input type="email" placeholder="Email address" />
          </label>
          <label>
            Password
            <div className="password-row">
              <input type="password" placeholder="Password" />
              {!isSignUp && (
                <button className="link-button small" type="button">
                  Forgot?
                </button>
              )}
            </div>
          </label>
          <button className="primary-btn">
            {isSignUp ? 'Sign up' : 'Sign in'}
          </button>
        </div>

        <p className="modal-footer-text">
          {footerText.question}{' '}
          <button
            type="button"
            className="link-button"
            onClick={() => onSwitchMode?.(footerText.nextMode)}
          >
            {footerText.action}
          </button>
        </p>
      </div>
    </div>
  );
}


