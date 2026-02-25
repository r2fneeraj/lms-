import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLeave } from '../context/LeaveContext';
import { FaSignInAlt, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { checkAndResetBalance } = useLeave();
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const result = login(email, password);

    if (result.success && result.user) {
      // Reset balance if applicable (for staff)
      checkAndResetBalance(result.user);
      
      // Navigate based on role
      navigate(`/${result.user.role}/dashboard`, { replace: true });
    } else {
      setError(result.message || 'Login failed.');
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100 d-flex align-items-center justify-content-center p-3">
      <div
        className="card shadow-sm border-0 rounded-3 bg-white"
        style={{ maxWidth: '400px', width: '100%' }}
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
            <p className="text-muted small text-uppercase fw-semibold mb-2">
              Ratan Tata Maharashtra State Skills University
            </p>
            <h5 className="fw-bold text-dark">
              Staff Leave Management System
            </h5>
          </div>

          {error && (
            <div className="alert alert-danger rounded-3 small">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} autoComplete="off">

            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control rounded-3"
                id="floatingEmail"
                placeholder="name@college.edu"
                value={email}
                autoComplete="off"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="floatingEmail" className="d-flex align-items-center gap-2">
                <FaEnvelope className="small" /> Email Address
              </label>
            </div>

            <div className="form-floating mb-4">
              <input
                type="password"
                className="form-control rounded-3"
                id="floatingPassword"
                placeholder="Password"
                value={password}
                autoComplete="new-password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="floatingPassword" className="d-flex align-items-center gap-2">
                <FaLock className="small" /> Password
              </label>
            </div>

            <div className="text-end mb-4">
              <Link to="/forgot-password" title="Forgot Password" style={{ textDecoration: 'none' }}>
                <small className="text-primary fw-semibold">Forgot Password?</small>
              </Link>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-3 fw-bold rounded-3 shadow-sm d-flex align-items-center justify-content-center gap-2"
            >
              <FaSignInAlt />
              SIGN IN
            </button>

            <div className="text-center border-top pt-3 mt-4">
              <Link
                to="/register"
                className="text-decoration-none fw-semibold small d-flex align-items-center justify-content-center gap-2"
              >
                <FaUserPlus />
                Create New Staff Account
              </Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
