import React, { useState } from 'react';
import './Login.css'; 

function Login({ isOpen, onClose }) {
  const [loginInput, setLoginInput] = useState(''); 
  const [otpInput, setOtpInput] = useState(''); 
  const [isOtpSent, setIsOtpSent] = useState(false); 

  
  if (!isOpen) return null;

  
  const isEmail = (input) => {
    return input.includes('@') || isNaN(input);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isOtpSent) {
      
      if (isEmail(loginInput)) {
        if (loginInput.includes('.') && loginInput.length > 5) {
          setIsOtpSent(true);
          alert(`OTP sent successfully to Email: ${loginInput}`);
        } else {
          alert('Please enter a valid email address');
        }
      } else {
        if (loginInput.length === 10) {
          setIsOtpSent(true);
          alert(`OTP sent successfully to +91 ${loginInput}`);
        } else {
          alert('Please enter a valid 10-digit mobile number');
        }
      }
    } else {
      
      if (otpInput.length === 4) {
        alert('Login Successful! Welcome to Freshcart.');
        onClose(); 
        resetForm();
      } else {
        alert('Please enter a valid 4-digit OTP');
      }
    }
  };

  const resetForm = () => {
    setIsOtpSent(false);
    setLoginInput('');
    setOtpInput('');
  };

  return (
    <div className="login-overlay" onClick={() => { onClose(); resetForm(); }}>
      <div className="login-modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="login-close-btn" onClick={() => { onClose(); resetForm(); }}>×</button>
        
        <div className="login-header">
          <h2>Welcome to Freshcart</h2>
          <p>{isOtpSent ? "Enter the 4-digit OTP sent to your account" : "Log in using your Mobile Number or Email Address."}</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {!isOtpSent ? (
            <>
              
              <div className="input-group">
                <label>Mobile Number or Email</label>
                <div className="phone-input-wrapper">
                  {!isEmail(loginInput) && loginInput.length > 0 && (
                    <span className="country-code">+91</span>
                  )}
                  <input 
                    type="text" 
                    placeholder="Enter 10-digit Mobile or Email ID" 
                    value={loginInput}
                    onChange={(e) => setLoginInput(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="login-submit-btn">
                Continue
              </button>
            </>
          ) : (
            <>
            
              <div className="input-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label>Enter 4-Digit OTP</label>
                  <span 
                    onClick={() => setIsOtpSent(false)} 
                    style={{ fontSize: '11px', color: '#ff3278', cursor: 'pointer', fontWeight: '600' }}
                  >
                    Edit Info?
                  </span>
                </div>
                <input 
                  type="text" 
                  placeholder="Enter OTP" 
                  maxLength="4"
                  className="otp-input"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))} // எண்கள் மட்டும்
                  required
                />
              </div>

              <button type="submit" className="login-submit-btn verify-btn">
                Verify & Proceed
              </button>
              
              <p className="resend-text" onClick={() => alert('OTP Resent!')}>
                Didn't receive OTP? <span>Resend</span>
              </p>
            </>
          )}
        </form>

        <p className="terms-text">
          By continuing, you agree to our <span>Terms of Service</span> & <span>Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}

export default Login;