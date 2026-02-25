import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaSave } from "react-icons/fa";

const ModifyProfile = () => {
  const { currentUser, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(currentUser?.fullName || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [mobile, setMobile] = useState(currentUser?.mobile || "");
  const [department, setDepartment] = useState(currentUser?.department || "");
  const [designation, setDesignation] = useState(currentUser?.designation || "");
  const [joiningDate, setJoiningDate] = useState(currentUser?.joiningDate || "");

  const role = currentUser?.role || 'staff';

  const handleSave = (e: FormEvent) => {
    e.preventDefault();

    // --- VALIDATION ---
    if (fullName.trim().length < 3) {
      alert('Full name must be at least 3 characters long.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (mobile && !/^[0-9]{10}$/.test(mobile)) {
      alert('Mobile number must be 10 digits.');
      return;
    }
    // ------------------

    const updatedData = {
      fullName,
      email,
      mobile,
      department,
      designation,
      joiningDate
    };

    // update profile in storage
    const result = updateProfile(updatedData);

    if (result.success) {
      alert('Profile updated successfully');
      navigate(`/${role}/dashboard`, { replace: true });
    } else {
      alert(result.message || 'Failed to update profile');
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 rounded-3 p-4 mx-auto bg-white" style={{ maxWidth: "800px" }}>
        <div className="mb-4">
          <h4 className="fw-bold text-dark mb-1">Modify Profile</h4>
          <p className="text-secondary small mb-0">Update your personal information</p>
        </div>

        <form onSubmit={handleSave}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-medium small">Full Name</label>
              <input
                type="text"
                className="form-control shadow-none border-light-subtle"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Email Address</label>
              <input
                type="email"
                className="form-control shadow-none border-light-subtle"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Mobile Number</label>
              <input
                type="tel"
                className="form-control shadow-none border-light-subtle"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Department</label>
              <input
                type="text"
                className="form-control shadow-none border-light-subtle"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Designation</label>
              <input
                type="text"
                className="form-control shadow-none border-light-subtle"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium small">Joining Date</label>
              <input
                type="date"
                className="form-control shadow-none border-light-subtle"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-4">
            <button type="submit" className="btn btn-primary px-4 py-2 rounded-3 shadow-sm border-0">
              <FaSave className="me-2" />
              Save Changes
            </button>
            <button 
              type="button" 
              className="btn btn-light px-4 py-2 rounded-3 ms-2 border-0"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModifyProfile;
