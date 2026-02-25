import React, { useState } from 'react';
import { useLeave } from '../../context/LeaveContext';
import { 
  FaInbox, 
  FaEye, 
  FaInfoCircle, 
  FaCalendarAlt, 
  FaUserAlt,
  FaFileUpload
} from 'react-icons/fa';
import type { LeaveRequest } from '../../types/Leave';

const AdminApprovalPanel: React.FC = () => {
  const { leaves, approveLeave, rejectLeave } = useLeave();
  const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null);

  const handleViewDetails = (leave: LeaveRequest) => {
    setSelectedLeave(leave);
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
        <FaInbox className="text-secondary" />
        <h5 className="fw-bold mb-0">Approval Panel</h5>
      </div>

      <div className="card border-0 rounded-3 bg-white overflow-hidden shadow-none mb-5">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr className="small text-uppercase fw-bold text-muted border-bottom">
                <th className="px-4 py-3 border-0">Staff Member</th>
                <th className="px-4 py-3 border-0">Leave Type</th>
                <th className="px-4 py-3 border-0">Date Range</th>
                <th className="px-4 py-3 border-0 text-center">Working Days</th>
                <th className="px-4 py-3 border-0">Status</th>
                <th className="px-4 py-3 border-0 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length > 0 ? (
                leaves.map((leave) => (
                  <tr key={leave.id} className="border-bottom border-light">
                    <td className="px-4 py-3">
                      <div className="d-flex align-items-center gap-2">
                        <div className="bg-light p-2 rounded-circle text-primary">
                          <FaUserAlt size={14} />
                        </div>
                        <div className="d-flex flex-column">
                          <span className="fw-bold text-dark">{leave.staffName}</span>
                          <span className="small text-muted">{leave.staffEmail}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 fw-bold text-dark small">{leave.leaveType}</td>
                    <td className="px-4 py-3 text-muted small">{formatDate(leave.fromDate)} → {formatDate(leave.toDate)}</td>
                    <td className="px-4 py-3 text-center small fw-bold">
                      <span className="badge bg-info bg-opacity-10 text-info rounded-pill px-3">{leave.totalDays}d</span>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(leave.status)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="d-flex justify-content-center gap-2">
                        {leave.status === 'Pending' ? (
                          <>
                            <button 
                              className="btn btn-sm btn-success px-3 fw-bold small shadow-none"
                              onClick={() => approveLeave(leave.id)}
                            >
                              Approve
                            </button>
                            <button 
                              className="btn btn-sm btn-danger px-3 fw-bold small shadow-none"
                              onClick={() => rejectLeave(leave.id)}
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <button 
                            className="btn btn-sm btn-link text-primary p-0 shadow-none border-0"
                            onClick={() => handleViewDetails(leave)}
                            data-bs-toggle="modal" 
                            data-bs-target="#leaveDetailModal"
                          >
                            <FaEye size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-5 text-center text-muted fw-semibold small">No leave requests in the system.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <div className="modal fade" id="leaveDetailModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 rounded-4 shadow-lg">
            <div className="modal-header border-bottom-0 p-4 pb-0">
              <h5 className="modal-title fw-bold d-flex align-items-center gap-2">
                <FaInfoCircle className="text-primary" /> Leave Details
              </h5>
              <button type="button" className="btn-close shadow-none" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body p-4">
              {selectedLeave ? (
                <div className="row g-4">
                  <div className="col-12 p-3 bg-light rounded-3 border border-light">
                     <label className="text-muted small fw-bold text-uppercase d-block mb-1 opacity-75">Employee Name</label>
                     <span className="fw-bold d-block text-dark">{selectedLeave.staffName}</span>
                     <span className="small text-muted">{selectedLeave.staffEmail}</span>
                  </div>
                  <div className="col-6">
                     <label className="text-muted small fw-bold text-uppercase d-block mb-1 opacity-75">Leave Type</label>
                     <span className="fw-bold text-dark">{selectedLeave.leaveType}</span>
                  </div>
                  <div className="col-6 text-end">
                     <label className="text-muted small fw-bold text-uppercase d-block mb-1 opacity-75">Current Status</label>
                     {getStatusBadge(selectedLeave.status)}
                  </div>
                  <div className="col-12">
                     <div className="p-3 border rounded-3 d-flex justify-content-between align-items-center bg-white border-light shadow-sm">
                        <div>
                           <label className="text-muted small fw-bold text-uppercase d-block mb-1 opacity-75">Requested Dates</label>
                           <FaCalendarAlt className="me-2 text-primary opacity-50" />
                           <span className="fw-bold small">{formatDate(selectedLeave.fromDate)} to {formatDate(selectedLeave.toDate)}</span>
                        </div>
                        <div className="text-center">
                           <label className="text-muted small fw-bold text-uppercase d-block mb-1 opacity-75">Working Days</label>
                           <span className="badge bg-primary rounded-pill px-4 py-2">{selectedLeave.totalDays}d</span>
                        </div>
                     </div>
                  </div>
                  <div className="col-12 mt-3">
                     <label className="text-muted small fw-bold text-uppercase d-block mb-1 opacity-75">Reason</label>
                     <p className="small mb-0 text-dark p-3 bg-light rounded-3 border border-light">{selectedLeave.reason}</p>
                  </div>
                  
                  {selectedLeave.medicalCertificate && (
                    <div className="col-12 mt-3">
                      <label className="text-muted small fw-bold text-uppercase d-block mb-2 opacity-75">Attachments</label>
                      <button 
                        className="btn btn-outline-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2 rounded-3 fw-bold"
                        onClick={() => {
                          const newTab = window.open();
                          if (newTab) {
                            newTab.document.write(`<iframe src="${selectedLeave.medicalCertificate}" width="100%" height="100%" style="border:none;"></iframe>`);
                          }
                        }}
                      >
                        <FaFileUpload /> View Medical Certificate
                      </button>
                    </div>
                  )}
                </div>
              ) : <p className="text-center p-5 text-muted">Loading...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminApprovalPanel;
