import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaUserEdit, FaUser, FaEnvelope, FaPhone, FaBuilding, FaBriefcase, FaCalendarAlt, FaIdBadge } from "react-icons/fa";

const Profile = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  if (!currentUser) return null;

  const profileFields = [
    { label: "Full Name", value: currentUser.fullName, icon: <FaUser className="text-primary" /> },
    { label: "Email Address", value: currentUser.email, icon: <FaEnvelope className="text-primary" /> },
    { label: "Mobile Number", value: currentUser.mobileNumber || "Not provided", icon: <FaPhone className="text-primary" /> },
    { label: "User ID", value: currentUser.userId, icon: <FaIdBadge className="text-primary" /> },
    { label: "Department", value: currentUser.department || "Not provided", icon: <FaBuilding className="text-primary" /> },
    { label: "Designation", value: currentUser.designation || "Not provided", icon: <FaBriefcase className="text-primary" /> },
    { label: "Joining Date", value: currentUser.joiningDate || "Not provided", icon: <FaCalendarAlt className="text-primary" /> },
  ];

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mx-auto bg-white" style={{ maxWidth: "800px" }}>
        <div className="bg-primary p-4 text-white text-center">
          <div className="bg-white rounded-circle d-inline-flex p-3 mb-3 shadow-sm">
            <FaUser size={50} className="text-primary" />
          </div>
          <h3 className="fw-bold mb-0">{currentUser.fullName}</h3>
          <p className="opacity-75 mb-0 text-uppercase small ls-1 fw-semibold">{currentUser.role} Account</p>
        </div>

        <div className="card-body p-4 p-md-5">
          <div className="row g-4">
            {profileFields.map((field, index) => (
              <div key={index} className="col-md-6">
                <div className="p-3 border rounded-3 bg-light h-100">
                  <label className="text-muted small fw-bold text-uppercase d-flex align-items-center gap-2 mb-2">
                    {field.icon} {field.label}
                  </label>
                  <p className="fw-bold text-dark mb-0">{field.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <button 
              onClick={() => navigate("/profile/edit")} 
              className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow-sm d-inline-flex align-items-center gap-2"
            >
              <FaUserEdit />
              Edit Profile Information
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .ls-1 { letter-spacing: 1px; }
      `}</style>
    </div>
  );
};

export default Profile;
