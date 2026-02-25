import { useLeave } from '../../context/LeaveContext';
import { 
  Calendar, 
  Clock, 
  Hourglass
} from 'lucide-react';

const StaffDashboard = () => {
  const { currentUser, leaves } = useLeave();

  if (!currentUser) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Safe defaults
  const casualBalance = currentUser.leaveBalance?.casual || 0;
  const medicalBalance = currentUser.leaveBalance?.medical || 0;
  const userLeaves = (leaves || []).filter(l => l.staffEmail === currentUser.email);
  const pendingCount = userLeaves.filter(l => l.status === 'Pending').length;

  // Monthly utilization for Casual Leave (Limit 5)
  const usedCasualThisMonth = userLeaves
    .filter(l => l.status === 'Approved' && l.leaveType === 'Casual Leave (CL)')
    .reduce((sum, l) => sum + (Number(l.totalDays) || 0), 0);
  
  // Yearly utilization for Medical Leave (Limit 10)
  const usedMedicalThisYear = userLeaves
    .filter(l => l.status === 'Approved' && l.leaveType === 'Medical Leave (ML)')
    .reduce((sum, l) => sum + (Number(l.totalDays) || 0), 0);

  const casualUsagePct = Math.min(100, (usedCasualThisMonth / 5) * 100);
  const medicalUsagePct = Math.min(100, (usedMedicalThisYear / 10) * 100);

  const sortedRecent = [...userLeaves]
    .sort((a, b) => new Date(b.appliedOn).getTime() - new Date(a.appliedOn).getTime())
    .slice(0, 5);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return <span className="badge bg-success-subtle text-success px-2 py-1 rounded-pill fw-semibold small">Approved</span>;
      case 'Rejected':
        return <span className="badge bg-danger-subtle text-danger px-2 py-1 rounded-pill fw-semibold small">Rejected</span>;
      default:
        return <span className="badge bg-warning-subtle text-warning px-2 py-1 rounded-pill fw-semibold small">Pending</span>;
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="container-fluid py-4 px-md-4">
      <div className="mb-4">
        <h2 className="h4 fw-bold text-dark mb-1">Dashboard</h2>
        <p className="text-muted small mb-0">Overview of your leave activity</p>
      </div>

      <div className="row g-3 g-md-4 mb-4">
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-4 me-3">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-secondary small fw-bold text-uppercase mb-1" style={{ letterSpacing: '0.05rem' }}>Casual Leave Remaining</p>
                <h2 className="fw-bold mb-0 text-dark">{casualBalance} <span className="fs-6 text-muted fw-normal">days</span></h2>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="d-flex align-items-center">
              <div className="bg-info bg-opacity-10 text-info p-3 rounded-4 me-3">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-secondary small fw-bold text-uppercase mb-1" style={{ letterSpacing: '0.05rem' }}>Medical Leave Remaining</p>
                <h2 className="fw-bold mb-0 text-dark">{medicalBalance} <span className="fs-6 text-muted fw-normal">days</span></h2>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="d-flex align-items-center">
              <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-4 me-3">
                <Hourglass size={24} />
              </div>
              <div>
                <p className="text-secondary small fw-bold text-uppercase mb-1" style={{ letterSpacing: '0.05rem' }}>Pending Requests</p>
                <h2 className="fw-bold mb-0 text-dark">{pendingCount} <span className="fs-6 text-muted fw-normal">requests</span></h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
            <h6 className="fw-bold text-dark mb-4 small text-uppercase" style={{ letterSpacing: '0.05rem' }}>Monthly Utilization (Casual)</h6>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-dark fw-semibold small">{usedCasualThisMonth} of 5 days used</span>
              <span className="text-primary fw-bold small">{Math.round(casualUsagePct)}%</span>
            </div>
            <div className="progress rounded-pill mb-4" style={{ height: '8px', backgroundColor: '#f0f2f5' }}>
              <div className="progress-bar rounded-pill" role="progressbar" style={{ width: `${casualUsagePct}%` }}></div>
            </div>

            <h6 className="fw-bold text-dark mb-4 mt-2 small text-uppercase" style={{ letterSpacing: '0.05rem' }}>Yearly Utilization (Medical)</h6>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-dark fw-semibold small">{usedMedicalThisYear} of 10 days used</span>
              <span className="text-info fw-bold small">{Math.round(medicalUsagePct)}%</span>
            </div>
            <div className="progress rounded-pill" style={{ height: '8px', backgroundColor: '#f0f2f5' }}>
              <div className="progress-bar bg-info rounded-pill" role="progressbar" style={{ width: `${medicalUsagePct}%` }}></div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white h-100">
            <div className="p-4 border-bottom border-light">
              <h6 className="fw-bold text-dark mb-0 small text-uppercase" style={{ letterSpacing: '0.05rem' }}>Recent Activity</h6>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="px-4 py-3 text-secondary small fw-bold text-uppercase border-0" style={{ fontSize: '0.65rem' }}>Leave Type</th>
                    <th className="px-4 py-3 text-secondary small fw-bold text-uppercase border-0 text-end" style={{ fontSize: '0.65rem' }}>Status</th>
                  </tr>
                </thead>
                <tbody className="border-0">
                  {sortedRecent.length > 0 ? (
                    sortedRecent.map((l) => (
                      <tr key={l.id}>
                        <td className="px-4 py-3">
                          <div className="fw-semibold text-dark small">{l.leaveType}</div>
                          <div className="text-muted" style={{ fontSize: '0.7rem' }}>Applied on {formatDate(l.appliedOn)}</div>
                        </td>
                        <td className="px-4 py-3 text-end">
                          {getStatusBadge(l.status)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={2} className="px-4 py-5 text-center text-muted small">No recent activity.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
