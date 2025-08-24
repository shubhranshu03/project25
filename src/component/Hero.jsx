import React, { useState } from 'react'
import './Hero.css'
import img1 from '../assets/img1.png'
import Appointments from './Appointments'

export default function Hero() {
  const [screen, setScreen] = useState('hero');

  const handleNext = () => {
    setScreen('appointments');
  };

  const handleBack = () => {
    setScreen('hero');
  };

  if (screen === 'appointments') {
    return <Appointments onBack={handleBack} />;
  }

  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1>Discover Verified Experts Instantly</h1>
        <p>CA, Lawyers, Doctors, Architects — All in One Place. Find Trusted Professionals in Finance, Legal, Healthcare & Infrastructure.</p>
        <div className="hero-actions">
          <button 
            className="skip-btn" 
            aria-label="Skip"
          >
            Skip
          </button>
          <button 
            className="next-btn" 
            onClick={handleNext}
            aria-label="Next"
          >
            <span>Next</span>
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg" 
              aria-hidden="true"
            >
              <path 
                d="M14.4297 5.93005L20.4997 12.0001L14.4297 18.0701" 
                stroke="white" 
                strokeWidth="1.5" 
                strokeMiterlimit="10" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M3.5 12H20.33" 
                stroke="white" 
                strokeWidth="1.5" 
                strokeMiterlimit="10" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="hero-image">
        <img 
          src={img1} 
          alt="Discover Experts Illustration" 
          loading="lazy" 
        />
      </div>
    </div>
  )
}
