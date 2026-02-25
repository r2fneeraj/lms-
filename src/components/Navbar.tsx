import { useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';
import { FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const role = currentUser?.role;
  const userName = currentUser?.fullName || 'User';
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link px-3 py-2 ${isActive ? 'fw-semibold border-bottom border-2 border-primary text-primary' : 'text-secondary'}`;

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-2 border-bottom sticky-top">
      <div className="container-fluid px-4">
        {/* Left Side: Branding */}
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img
            src={logo}
            alt="Logo"
            style={{ height: '35px', width: '35px', objectFit: 'contain' }}
          />
          <span className="fw-semibold text-dark mb-0">LMS</span>
        </NavLink>

        {/* Toggler for Mobile */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links (Center) */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-2">
            {role === 'admin' && (
              <>
                <li className="nav-item">
                  <NavLink to="/admin/dashboard" className={navLinkClass}>Dashboard</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/admin/approval" className={navLinkClass}>Approval Panel</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/admin/employees" className={navLinkClass}>Employees</NavLink>
                </li>
              </>
            )}
            {role === 'staff' && (
              <>
                <li className="nav-item">
                  <NavLink to="/staff/dashboard" className={navLinkClass}>Dashboard</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/staff/apply" className={navLinkClass}>Apply Leave</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/staff/history" className={navLinkClass}>Leave History</NavLink>
                </li>
              </>
            )}
          </ul>

          {/* Right Side: User Profile Dropdown */}
          <div className="dropdown mt-3 mt-lg-0">
            <button
              className="btn btn-light d-flex align-items-center gap-2"
              type="button"
              data-bs-toggle="dropdown"
            >
              <FaUserCircle size={22} />
              <span className="fw-medium small">{userName}</span>
            </button>

            <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3">
              <li>
                <button className="dropdown-item" onClick={() => navigate('/profile')}>
                  View Profile
                </button>
              </li>
              <li>
                <button className="dropdown-item" onClick={() => navigate('/profile/edit')}>
                  Modify Profile
                </button>
              </li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button className="dropdown-item text-danger" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
