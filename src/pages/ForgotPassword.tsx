import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaKey, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import logo from '../assets/logo.png';
import { findUserByEmail, resetPassword } from '../utils/auth';

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password, 4: Success
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState(''); // Simulated OTP
  const navigate = useNavigate();

  const handleSendOtp = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const user = findUserByEmail(email);
    if (!user) {
      setError('No account found with this email address.');
      return;
    }

    // Simulate OTP generation (In real app, call backend to run python script)
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    
    console.log(`[DEBUG] OTP for ${email}: ${newOtp}`);
    // Show alert for demo purposes since we don't have a real backend to trigger the python script
    alert(`DEMO MODE: OTP sent to ${email}

OTP is: ${newOtp}

(In production, the python script would send this email)`);
    
    setStep(2);
  };

  const handleVerifyOtp = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp === generatedOtp) {
      setStep(3);
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  const handleResetPassword = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = resetPassword(email, newPassword);
    if (result.success) {
      setStep(4);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100 d-flex align-items-center justify-content-center p-3">
      <div
        className="card shadow-sm border-0 rounded-3 bg-white"
        style={{ maxWidth: '450px', width: '100%' }}
      >
        <div className="card-body p-4 p-md-5">
          {/* Logo + Title */}
          <div className="text-center mb-4">
            <img
              src={logo}
              alt="University Logo"
              className="img-fluid mb-3"
              style={{ height: '60px', objectFit: 'contain' }}
            />
            <h5 className="fw-bold text-dark">Reset Your Password</h5>
            <p className="text-muted small">
              {step === 1 && "Enter your email to receive a password reset OTP"}
              {step === 2 && `Enter the 6-digit OTP sent to ${email}`}
              {step === 3 && "Create a new strong password for your account"}
            </p>
          </div>

          {error && (
            <div className="alert alert-danger rounded-3 small py-2">
              {error}
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleSendOtp}>
              <div className="form-floating mb-4">
                <input
                  type="email"
                  className="form-control rounded-3"
                  id="resetEmail"
                  placeholder="name@college.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <label htmlFor="resetEmail" className="d-flex align-items-center gap-2">
                  <FaEnvelope className="small" /> Email Address
                </label>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-3 fw-bold rounded-3">
                SEND OTP
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOtp}>
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className="form-control rounded-3 text-center fs-4 fw-bold"
                  style={{ letterSpacing: '8px' }}
                  id="otpInput"
                  placeholder="000000"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  required
                />
                <label htmlFor="otpInput" className="d-flex align-items-center gap-2">
                  <FaKey className="small" /> Enter 6-Digit OTP
                </label>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-3 fw-bold rounded-3">
                VERIFY OTP
              </button>
              <div className="text-center mt-3">
                <button 
                  type="button" 
                  className="btn btn-link btn-sm text-decoration-none"
                  onClick={() => setStep(1)}
                >
                  Resend OTP or Change Email
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleResetPassword}>
              <div className="form-floating mb-3">
                <input
                  type="password"
                  className="form-control rounded-3"
                  id="newPass"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <label htmlFor="newPass" className="d-flex align-items-center gap-2">
                  <FaLock className="small" /> New Password
                </label>
              </div>
              <div className="form-floating mb-4">
                <input
                  type="password"
                  className="form-control rounded-3"
                  id="confirmPass"
                  placeholder="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <label htmlFor="confirmPass" className="d-flex align-items-center gap-2">
                  <FaLock className="small" /> Confirm New Password
                </label>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-3 fw-bold rounded-3">
                RESET PASSWORD
              </button>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-4">
              <FaCheckCircle className="text-success mb-3" size={60} />
              <h4 className="fw-bold mb-3">Success!</h4>
              <p className="text-muted mb-4">Your password has been reset successfully. You can now log in with your new password.</p>
              <button 
                onClick={() => navigate('/')} 
                className="btn btn-primary w-100 py-3 fw-bold rounded-3"
              >
                GO TO LOGIN
              </button>
            </div>
          )}

          {step !== 4 && (
            <div className="text-center mt-4 pt-3 border-top">
              <Link to="/" className="text-decoration-none small text-muted d-flex align-items-center justify-content-center gap-2">
                <FaArrowLeft /> Back to Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
