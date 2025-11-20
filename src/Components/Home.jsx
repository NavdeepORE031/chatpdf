import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()
  const [isSignUp, setIsSignUp] = useState(false)


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-12">
      {/* Main Container */}
      <div className="auth-container w-full max-w-4xl">
        <div className={`auth-card ${isSignUp ? 'flipped' : ''}`}>
          
          {/* Left Panel - Sign In Form */}
          <div className="auth-panel signin-panel">
            <div className="panel-content">
              <h2 className="signin-title">Sign in</h2>
              
              <form 
                className="auth-form" 
                onSubmit={(e) => {
                  e.preventDefault()
                  navigate('/chat')
                }}
              >
                <div className="form-group">
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="password"
                    required
                    placeholder="Password"
                    className="form-input"
                  />
                </div>
                
                <div className="form-footer">
                  <a href="#" className="forgot-link">Forgot your password?</a>
                </div>
                
                <button type="submit" className="signin-button">
                  SIGN IN
                </button>
              </form>
            </div>
          </div>

          {/* Right Panel - Sign Up Message */}
          <div className="auth-panel signup-panel">
            <div className="panel-content signup-content">
              <h2 className="signup-title">Hello, Friend!</h2>
              <p className="signup-text">
                Enter your personal details and start journey with us
              </p>
              <button 
                type="button"
                onClick={() => setIsSignUp(true)}
                className="signup-toggle-button"
              >
                SIGN UP
              </button>
            </div>
          </div>

          {/* Right Panel - Sign Up Form */}
          <div className="auth-panel signup-form-panel">
            <div className="panel-content">
              <h2 className="signin-title">Sign up</h2>
              
              <form 
                className="auth-form" 
                onSubmit={(e) => {
                  e.preventDefault()
                  navigate('/signin')
                }}
              >
                <div className="form-group">
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="password"
                    required
                    placeholder="Password"
                    className="form-input"
                  />
                </div>
                
                <button type="submit" className="signin-button">
                  SIGN UP
                </button>
              </form>
            </div>
          </div>

          {/* Left Panel - Sign In Message */}
          <div className="auth-panel signin-message-panel">
            <div className="panel-content signup-content">
              <h2 className="signup-title">Welcome Back!</h2>
              <p className="signup-text">
                To keep connected with us please login with your personal info
              </p>
              <button 
                type="button"
                onClick={() => setIsSignUp(false)}
                className="signup-toggle-button"
              >
                SIGN IN
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
