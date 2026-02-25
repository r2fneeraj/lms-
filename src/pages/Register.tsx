import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUserPlus, FaEnvelope, FaLock, FaUser, FaPhone, FaIdCard } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Register = () => {
  const [userId, setUserId] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  // Auto-generate User_ID on mount
  useEffect(() => {
    const newUserId = 'USR-' + Math.floor(1000 + Math.random() * 9000);
    setUserId(newUserId);
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // --- VALIDATION ---
    
    // Name validation
    if (fullName.trim().length < 3) {
      setError('Full name must be at least 3 characters long.');
      return;
    }

    // Email validation (Basic regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Mobile validation (10 digits)
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobileNumber)) {
      setError('Mobile number must be exactly 10 digits.');
      return;
    }

    // Password validation (Min 6 chars)
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // ------------------

    const result = register({
      userId,
      fullName,
      email,
      mobileNumber,
      password,
    });

    if (result.success) {
      // Redirect to profile page
      navigate('/profile', { state: { newUser: true } });
    } else {
      setError(result.message || 'Registration failed.');
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100 d-flex align-items-center justify-content-center p-3">
      <div className="card shadow-sm border-0 rounded-3 overflow-hidden bg-white" style={{ maxWidth: '450px', width: '100%' }}>
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <img
              src={logo}
              alt="Company Logo"
              className="img-fluid mb-2"
              style={{ height: '60px', objectFit: 'contain' }}
            />
            <h5 className="fw-bold text-dark mb-1">
              Leave Management System
            </h5>
            <p className="text-muted small text-uppercase fw-semibold ls-1">
              Create User Account
            </p>
          </div>

          {error && (
            <div className="alert alert-danger rounded-3 small mb-3">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} autoComplete="off">
            {/* User ID Field (Read-only) */}
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control border shadow-none rounded-3"
                id="floatingUserId"
                placeholder="User ID"
                value={userId}
                readOnly
              />
              <label htmlFor="floatingUserId" className="text-muted d-flex align-items-center gap-2">
                <FaIdCard className="small" /> User ID
              </label>
            </div>

            {/* Full Name Field */}
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control border shadow-none rounded-3"
                id="floatingFullName"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <label htmlFor="floatingFullName" className="text-muted d-flex align-items-center gap-2">
                <FaUser className="small" /> Full Name
              </label>
            </div>

            {/* Email Field */}
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control border shadow-none rounded-3"
                id="floatingEmail"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="floatingEmail" className="text-muted d-flex align-items-center gap-2">
                <FaEnvelope className="small" /> Email Address
              </label>
            </div>

            {/* Mobile Number Field */}
            <div className="form-floating mb-3">
              <input
                type="tel"
                className="form-control border shadow-none rounded-3"
                id="floatingMobile"
                placeholder="Mobile Number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                required
              />
              <label htmlFor="floatingMobile" className="text-muted d-flex align-items-center gap-2">
                <FaPhone className="small" /> Mobile Number
              </label>
            </div>

            {/* Password Field */}
            <div className="form-floating mb-4">
              <input
                type="password"
                className="form-control border shadow-none rounded-3"
                id="floatingPassword"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="floatingPassword" className="text-muted d-flex align-items-center gap-2">
                <FaLock className="small" /> Password
              </label>
            </div>

            <button type="submit" className="btn btn-primary w-100 py-3 fw-bold mb-3 shadow-sm rounded-3 d-flex align-items-center justify-content-center gap-2">
              <FaUserPlus />
              REGISTER
            </button>

            <div className="text-center border-top pt-3 mt-3">
              <span className="text-muted small">Already have an account? </span>
              <Link to="/" className="text-primary text-decoration-none small fw-bold">
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
