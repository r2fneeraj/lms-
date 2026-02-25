import React, { useState } from 'react';
import { useLeave } from '../../context/LeaveContext';
import { 
  FaUsers, 
  FaSearch, 
  FaInfoCircle, 
  FaHistory, 
  FaCalendarAlt 
} from 'react-icons/fa';
import type { LeaveRequest, User } from '../../types/Leave';

const EmployeeDetails: React.FC = () => {
  const { leaves } = useLeave();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStaff, setSelectedStaff] = useState<any>(null);

  const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
  const staff = users.filter((u: any) => u.role === 'staff');

  const filteredStaff = staff.filter((s: any) => 
    s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetails = (user: User) => {
    const staffLeaves = leaves.filter(l => l.staffEmail === user.email);
    setSelectedStaff({
      ...user,
      history: staffLeaves
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved': return <span className="badge bg-success-subtle text-success border border-success border-opacity-10 px-2 py-1 rounded-pill fw-bold small">Approved</span>;
      case 'Rejected': return <span className="badge bg-danger-subtle text-danger border border-danger border-opacity-10 px-2 py-1 rounded-pill fw-bold small">Rejected</span>;
      default: return <span className="badge bg-warning-subtle text-warning border border-warning border-opacity-10 px-2 py-1 rounded-pill fw-bold small">Pending</span>;
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="container-fluid p-3 bg-light min-vh-100">
      <div className="mb-4 d-flex align-items-center gap-2">
        <FaUsers className="text-secondary" />
        <h5 className="fw-bold mb-0">Staff Member Details</h5>
      </div>

      <div className="card border-0 rounded-3 bg-white p-3 mb-4 shadow-sm">
        <div className="row">
          <div className="col-md-6">
            <div className="input-group rounded-pill overflow-hidden border border-light bg-light">
              <span className="input-group-text bg-transparent border-0 ps-4">
                <FaSearch className="text-muted" />
              </span>
              <input 
                type="text" 
                className="form-control border-0 bg-transparent shadow-none p-3 fw-bold small"
                placeholder="Search staff by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 rounded-3 bg-white overflow-hidden shadow-sm mb-5">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr className="small text-uppercase fw-bold text-muted border-bottom">
                <th className="px-4 py-3 border-0">Name</th>
                <th className="px-4 py-3 border-0">Email</th>
                <th className="px-4 py-3 border-0 text-center">Casual Bal.</th>
                <th className="px-4 py-3 border-0 text-center">Medical Bal.</th>
                <th className="px-4 py-3 border-0 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.length > 0 ? (
                filteredStaff.map((s: any) => (
                  <tr key={s.email} className="border-bottom border-light">
                    <td className="px-4 py-3 fw-bold text-dark">{s.fullName}</td>
                    <td className="px-4 py-3 text-muted small">{s.email}</td>
                    <td className="px-4 py-3 text-center small fw-bold text-primary">{s.leaveBalance?.casual ?? 0}d</td>
                    <td className="px-4 py-3 text-center small fw-bold text-info">{s.leaveBalance?.medical ?? 0}d</td>
                    <td className="px-4 py-3 text-center">
                      <button 
                        className="btn btn-sm btn-outline-primary rounded-pill px-3 fw-bold"
                        onClick={() => handleViewDetails(s)}
                        data-bs-toggle="modal" 
                        data-bs-target="#employeeDetailsModal"
                      >
                        View Info
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-5 text-center text-muted fw-semibold small">No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <div className="modal fade" id="employeeDetailsModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content border-0 rounded-4 shadow-lg">
            <div className="modal-header border-bottom-0 p-4 pb-0">
              <h5 className="modal-title fw-bold d-flex align-items-center gap-2">
                <FaInfoCircle className="text-primary" /> Staff Profile Summary
              </h5>
              <button type="button" className="btn-close shadow-none" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body p-4">
              {selectedStaff ? (
                <div>
                  <div className="row g-3 mb-5 p-3 bg-light rounded-4 border border-light mx-1">
                    <div className="col-md-6 border-end border-light">
                       <label className="text-muted small fw-bold text-uppercase d-block mb-1 ls-1">Employee Details</label>
                       <h5 className="fw-bold mb-0 text-dark">{selectedStaff.fullName}</h5>
                       <p className="text-primary small mb-0">{selectedStaff.email}</p>
                    </div>
                    <div className="col-md-6">
                       <div className="row g-2">
                          <div className="col-6">
                             <div className="p-2 bg-white rounded-3 text-center border border-light shadow-sm">
                                <label className="text-muted small fw-bold text-uppercase d-block mb-1 ls-1">Casual</label>
                                <span className="fw-bold text-primary fs-5">{selectedStaff.leaveBalance?.casual ?? 0}d</span>
                             </div>
                          </div>
                          <div className="col-6">
                             <div className="p-2 bg-white rounded-3 text-center border border-light shadow-sm">
                                <label className="text-muted small fw-bold text-uppercase d-block mb-1 ls-1">Medical</label>
                                <span className="fw-bold text-info fs-5">{selectedStaff.leaveBalance?.medical ?? 0}d</span>
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>

                  <div>
                    <h6 className="fw-bold mb-3 d-flex align-items-center gap-2 small text-uppercase text-muted">
                      <FaHistory className="text-secondary opacity-50" /> Full Leave History
                    </h6>
                    <div className="table-responsive rounded-3 border border-light shadow-none">
                      <table className="table table-sm table-hover align-middle mb-0">
                        <thead className="bg-light">
                          <tr className="small text-uppercase fw-bold text-muted border-bottom">
                            <th className="p-3 border-0">Type</th>
                            <th className="p-3 border-0">Dates</th>
                            <th className="p-3 border-0 text-center">Days</th>
                            <th className="p-3 border-0">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedStaff.history.length > 0 ? (
                            selectedStaff.history.map((h: LeaveRequest) => (
                              <tr key={h.id} className="border-bottom border-light">
                                <td className="p-3 fw-bold text-dark small">{h.leaveType}</td>
                                <td className="p-3 small text-muted">
                                  <FaCalendarAlt className="me-2 text-primary opacity-50" /> {formatDate(h.fromDate)} to {formatDate(h.toDate)}
                                </td>
                                <td className="p-3 text-center fw-bold small">{h.totalDays}d</td>
                                <td className="p-3">{getStatusBadge(h.status)}</td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={4} className="p-4 text-center text-muted small fw-medium">No history recorded.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : <div className="p-5 text-center text-muted">Loading employee details...</div>}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .ls-1 { letter-spacing: 0.5px; }
      `}</style>
    </div>
  );
};

export default EmployeeDetails;
