import React, { useState } from 'react'
import './Invoices.css'
import img3 from '../assets/img4.png'
import SignUp from './SignUp'

export default function Invoices({ onBack }) {
  const [screen, setScreen] = useState('invoices');

  const handleNext = () => {
    setScreen('signup');
  };

  const handleBackToInvoices = () => {
    setScreen('invoices');
  };

  const handleBackToAppointments = () => {
    onBack();
  };

  if (screen === 'signup') {
    return <SignUp onBack={handleBackToInvoices} />;
  }

  return (
    <div className="invoices-container">
      <div className="invoices-content">
        <h1>Pay Securely. Get Instant Invoices.</h1>
        <p>Integrated Wallet, UPI, Card Payments & Auto-Generated Bills — Fully Secure And Compliant.</p>
        <div className="invoices-actions">
          <button 
            className="skip-btn" 
            onClick={handleBackToAppointments}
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
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.4297 5.93005L20.4997 12.0001L14.4297 18.0701" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3.5 12H20.33" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      <div className="invoices-image">
        <img src={img3} alt="Pay Securely Illustration" loading="lazy" />
      </div>
    </div>
  )
}
