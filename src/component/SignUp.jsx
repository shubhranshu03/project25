import React, { useState } from 'react'
import './SignUp.css'
import Welcome from './Welcome'

export default function SignUp({ onBack }) {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [screen, setScreen] = useState('signup');
  const [passwordErrors, setPasswordErrors] = useState([]);

  const validatePassword = (pwd) => {
    const errors = [];
    
    if (pwd.length < 8) {
      errors.push("At least 8 characters long");
    }
    
    if (!/[A-Z]/.test(pwd)) {
      errors.push("At least one uppercase letter");
    }
    
    if (!/[a-z]/.test(pwd)) {
      errors.push("At least one lowercase letter");
    }
    
    if (!/[0-9]/.test(pwd)) {
      errors.push("At least one number");
    }
    
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) {
      errors.push("At least one special character");
    }
    
    return errors;
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setPasswordErrors(validatePassword(newPassword));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Final validation before submission
    const finalErrors = validatePassword(password);
    
    if (finalErrors.length === 0 && termsAccepted) {
      console.log('Form submitted', { name, mobileNumber, email, password });
      setScreen('welcome');
    } else {
      setPasswordErrors(finalErrors);
    }
  };

  const handleContinue = () => {
    // Add any additional logic for continuing to the next screen
    console.log('Continuing to explore');
  };

  if (screen === 'welcome') {
    return <Welcome userName={name} onContinue={handleContinue} />;
  }

  return (
    <div className="signup-container">
      <div className="signup-header">
        <div className="signup-logo">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M12 2L2 7L12 12L22 7L12 2Z" 
              stroke="#4361EE" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <path 
              d="M2 17L12 22L22 17" 
              stroke="#4361EE" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <path 
              d="M2 12L12 17L22 12" 
              stroke="#4361EE" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1>Join ProZsphere — Book Or Offer Expert Services</h1>
      </div>
      
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input 
            type="text" 
            placeholder="Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required 
          />
        </div>
        
        <div className="form-group phone-input">
          <div className="country-code">
            <img 
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAKklEQVQ4jWNgYGD4Twzu6FhFFGYYNXDUwGFpIAk2E4dHDRw1cDgaCAASFOffhEIO3gAAAABJRU5ErkJggg==" 
              alt="India Flag" 
            />
            <span>+91</span>
          </div>
          <input 
            type="tel" 
            placeholder="Mobile Number" 
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            required 
          />
        </div>
        
        <div className="form-group">
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
        
        <div className="form-group password-input">
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={handlePasswordChange}
            required 
          />
          {passwordErrors.length > 0 && (
            <div className="password-requirements">
              <p>Password must have:</p>
              <ul>
                {passwordErrors.map((error, index) => (
                  <li key={index} className="error-item">{error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        <div className="form-group checkbox-group">
          <input 
            type="checkbox" 
            id="terms-checkbox"
            checked={termsAccepted}
            onChange={() => setTermsAccepted(!termsAccepted)}
            required 
          />
          <label htmlFor="terms-checkbox">
            I Agree To The Terms & Conditions And Privacy Policy
          </label>
        </div>
        
        <button 
          type="submit" 
          className="create-account-btn"
          disabled={!termsAccepted || passwordErrors.length > 0}
        >
          Create My Account
        </button>
        
        <div className="login-link">
          <span>Already have an account?</span>
          <a href="#login">Log in now.</a>
        </div>
      </form>
    </div>
  )
}
