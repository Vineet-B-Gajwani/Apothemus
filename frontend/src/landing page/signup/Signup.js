import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../login/Auth.css';

function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    mobile: '',
    pan: '',
    dob: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleNext = (e) => {
    e.preventDefault();
    setError('');

    if (step === 1) {
      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (form.password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('http://localhost:3002/api/auth/signup', {
        username: form.username,
        email: form.email,
        password: form.password,
        name: form.name,
        mobile: form.mobile,
        pan: form.pan,
        dob: form.dob,
      });

      // Store JWT and user data
      localStorage.setItem('authToken', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      setSubmitted(true);
      // Save token for the dashboard redirect
      window.__signupToken = res.data.token;
    } catch (err) {
      setError(
        err.response?.data?.message || 'Signup failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const stepDot = (s) => {
    if (s < step) return 'auth-step-dot completed';
    if (s === step) return 'auth-step-dot active';
    return 'auth-step-dot inactive';
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left branding */}
        <div className="auth-branding">
          <div className="auth-branding-content">
            <div className="auth-brand-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="auth-brand-title">Start Trading Today</h1>
            <p className="auth-brand-subtitle">
              Open your free demat account in minutes. Zero account opening fees, flat ₹20 brokerage on intraday &amp; F&amp;O trades.
            </p>
            <div className="auth-stats-row">
              <div className="auth-stat">
                <span className="auth-stat-value">₹0</span>
                <span className="auth-stat-label">Equity Delivery</span>
              </div>
              <div className="auth-stat-divider"></div>
              <div className="auth-stat">
                <span className="auth-stat-value">₹20</span>
                <span className="auth-stat-label">Intraday &amp; F&amp;O</span>
              </div>
              <div className="auth-stat-divider"></div>
              <div className="auth-stat">
                <span className="auth-stat-value">₹0</span>
                <span className="auth-stat-label">Mutual Funds</span>
              </div>
            </div>
          </div>
          <div className="auth-branding-bg-shapes">
            <div className="auth-shape auth-shape-1"></div>
            <div className="auth-shape auth-shape-2"></div>
            <div className="auth-shape auth-shape-3"></div>
          </div>
        </div>

        {/* Right form */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            {submitted ? (
              <div className="auth-success">
                <div className="auth-success-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>Account Created!</h3>
                <p>
                  Welcome aboard, <strong>{form.name}</strong>! Your trading account has been set up successfully. You can now sign in to your dashboard.
                </p>
                <button
                  className="auth-submit-btn"
                  onClick={() => window.location.href = `http://localhost:3001?token=${localStorage.getItem('authToken')}`}
                >
                  Go to Dashboard
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            ) : (
              <>
                <div className="auth-form-header">
                  <h2>Create Account</h2>
                  <p>Fill in your details to get started</p>
                </div>

                {/* Step indicator */}
                <div className="auth-steps">
                  {[1, 2, 3].map((s) => (
                    <React.Fragment key={s}>
                      <div className={stepDot(s)}>{s < step ? '✓' : s}</div>
                      {s < 3 && (
                        <div className={`auth-step-line ${step > s ? 'active' : 'inactive'}`}></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {error && (
                  <div className="auth-alert auth-alert-error">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                      <path d="M15 9L9 15M9 9L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span>{error}</span>
                  </div>
                )}

                {/* Step 1: Credentials */}
                {step === 1 && (
                  <form onSubmit={handleNext} className="auth-form">
                    <div className="auth-field">
                      <label htmlFor="signup-name">Full Name</label>
                      <div className="auth-input-wrapper">
                        <svg className="auth-input-icon" viewBox="0 0 24 24" fill="none">
                          <path d="M20 21V19C20 16.79 18.21 15 16 15H8C5.79 15 4 16.79 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                        <input
                          type="text" id="signup-name" name="name"
                          placeholder="John Doe" value={form.name}
                          onChange={handleChange} required
                        />
                      </div>
                    </div>

                    <div className="auth-field">
                      <label htmlFor="signup-email">Email Address</label>
                      <div className="auth-input-wrapper">
                        <svg className="auth-input-icon" viewBox="0 0 24 24" fill="none">
                          <rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="2"/>
                          <path d="M2 7L12 13L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <input
                          type="email" id="signup-email" name="email"
                          placeholder="john@example.com" value={form.email}
                          onChange={handleChange} required autoComplete="email"
                        />
                      </div>
                    </div>

                    <div className="auth-field">
                      <label htmlFor="signup-username">Username</label>
                      <div className="auth-input-wrapper">
                        <svg className="auth-input-icon" viewBox="0 0 24 24" fill="none">
                          <path d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21" stroke="currentColor" strokeWidth="2"/>
                          <path d="M4 21H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <input
                          type="text" id="signup-username" name="username"
                          placeholder="johndoe" value={form.username}
                          onChange={handleChange} required minLength={3}
                          autoComplete="username"
                        />
                      </div>
                    </div>

                    <div className="auth-field-row">
                      <div className="auth-field">
                        <label htmlFor="signup-password">Password</label>
                        <div className="auth-input-wrapper">
                          <svg className="auth-input-icon" viewBox="0 0 24 24" fill="none">
                            <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2"/>
                            <path d="M7 11V7C7 4.24 9.24 2 12 2C14.76 2 17 4.24 17 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            id="signup-password" name="password"
                            placeholder="••••••••" value={form.password}
                            onChange={handleChange} required minLength={6}
                            autoComplete="new-password"
                          />
                        </div>
                      </div>
                      <div className="auth-field">
                        <label htmlFor="signup-confirm">Confirm</label>
                        <div className="auth-input-wrapper">
                          <svg className="auth-input-icon" viewBox="0 0 24 24" fill="none">
                            <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2"/>
                            <path d="M7 11V7C7 4.24 9.24 2 12 2C14.76 2 17 4.24 17 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            id="signup-confirm" name="confirmPassword"
                            placeholder="••••••••" value={form.confirmPassword}
                            onChange={handleChange} required minLength={6}
                            autoComplete="new-password"
                          />
                        </div>
                      </div>
                    </div>

                    <button type="submit" className="auth-submit-btn">
                      Continue
                      <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                        <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </form>
                )}

                {/* Step 2: Mobile verification */}
                {step === 2 && (
                  <form onSubmit={handleNext} className="auth-form">
                    <div className="auth-field">
                      <label htmlFor="signup-mobile">Mobile Number</label>
                      <div className="auth-input-wrapper">
                        <svg className="auth-input-icon" viewBox="0 0 24 24" fill="none">
                          <rect x="5" y="2" width="14" height="20" rx="3" stroke="currentColor" strokeWidth="2"/>
                          <line x1="12" y1="18" x2="12" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <input
                          type="tel" id="signup-mobile" name="mobile"
                          placeholder="+91 9876543210" value={form.mobile}
                          onChange={handleChange} maxLength={10}
                          pattern="[0-9]{10}" required
                        />
                      </div>
                    </div>

                    <div className="auth-field">
                      <label htmlFor="signup-dob">Date of Birth</label>
                      <div className="auth-input-wrapper">
                        <svg className="auth-input-icon" viewBox="0 0 24 24" fill="none">
                          <rect x="3" y="4" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
                          <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <input
                          type="date" id="signup-dob" name="dob"
                          value={form.dob} onChange={handleChange} required
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        type="button"
                        className="auth-submit-btn"
                        style={{ background: '#e2e8f0', color: '#475569', flex: '0 0 auto', width: 'auto', paddingLeft: '24px', paddingRight: '24px' }}
                        onClick={() => setStep(1)}
                      >
                        Back
                      </button>
                      <button type="submit" className="auth-submit-btn" style={{ flex: 1 }}>
                        Continue
                        <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                          <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </div>
                  </form>
                )}

                {/* Step 3: PAN & Submit */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} className="auth-form">
                    <div className="auth-field">
                      <label htmlFor="signup-pan">PAN Number</label>
                      <div className="auth-input-wrapper">
                        <svg className="auth-input-icon" viewBox="0 0 24 24" fill="none">
                          <rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="2"/>
                          <path d="M6 12H10M14 8H18M14 12H18M14 16H18M6 16H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <input
                          type="text" id="signup-pan" name="pan"
                          placeholder="ABCDE1234F" value={form.pan}
                          onChange={handleChange} maxLength={10} required
                          style={{ textTransform: 'uppercase' }}
                        />
                      </div>
                    </div>

                    <p className="auth-terms">
                      By creating an account, you agree to our{' '}
                      <a href="#">Terms &amp; Conditions</a> and{' '}
                      <a href="#">Privacy Policy</a>.
                    </p>

                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        type="button"
                        className="auth-submit-btn"
                        style={{ background: '#e2e8f0', color: '#475569', flex: '0 0 auto', width: 'auto', paddingLeft: '24px', paddingRight: '24px' }}
                        onClick={() => setStep(2)}
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className={`auth-submit-btn ${loading ? 'auth-loading' : ''}`}
                        disabled={loading}
                        style={{ flex: 1 }}
                      >
                        {loading ? (
                          <span className="auth-spinner"></span>
                        ) : (
                          <>
                            Create Account
                            <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                              <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}

                <div className="auth-footer">
                  <p>
                    Already have an account?{' '}
                    <Link to="/login" className="auth-link">Sign In</Link>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;