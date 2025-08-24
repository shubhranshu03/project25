import React from 'react'
import './Appointments.css'
import img2 from '../assets/image2.png'
import Invoices from './Invoices'

export default function Appointments({ onBack }) {
  const [screen, setScreen] = React.useState('appointments');

  const handleNext = () => {
    setScreen('invoices');
  };

  const handleBackToAppointments = () => {
    setScreen('appointments');
  };

  const handleBackToHero = () => {
    onBack();
  };

  if (screen === 'invoices') {
    return <Invoices onBack={handleBackToAppointments} />;
  }

  return (
    <div className="appointments-container">
      <div className="appointments-content">
        <h1>Book Appointments, On Your Time</h1>
        <p>Check Real-Time Availability, Schedule Video Calls Or In-Person Meetings With Just A Few Taps</p>
        <div className="appointments-actions">
          <button 
            className="skip-btn" 
            onClick={handleBackToHero}
            aria-label="Back"
          >
            Skip
          </button>
          <button 
            className="next-btn" 
            onClick={handleNext}
            aria-label="Continue"
          >
            <span>Continue</span>
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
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
      <div className="appointments-image">
        <img 
          src={img2} 
          alt="Book Appointments Illustration" 
          loading="lazy" 
        />
      </div>
    </div>
  )
}
