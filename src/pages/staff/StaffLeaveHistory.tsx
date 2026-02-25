import { useLeave } from '../../context/LeaveContext';
import { FaHistory, FaDownload } from 'react-icons/fa';

const StaffLeaveHistory = () => {
  const { leaves, currentUser } = useLeave();

  if (!currentUser) return <div className="p-5 text-center">Loading...</div>;

  const userLeaves = (leaves || [])
    .filter(l => l.staffEmail === currentUser.email)
    .sort((a, b) => new Date(b.appliedOn).getTime() - new Date(a.appliedOn).getTime());

  const handleDownloadCSV = () => {
    // CSV Headers
    const headers = ['Leave Type', 'Applied On', 'From Date', 'To Date', 'Total Days', 'Status', 'Remarks'];
    
    // Format data rows
    const rows = userLeaves.map(l => [
      l.leaveType,
      l.appliedOn,
      l.fromDate,
      l.toDate,
      l.totalDays,
      l.status,
      `"${l.reason.replace(/"/g, '""')}"` // Handle quotes in CSV
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    // Create Blob and download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    // File name: leave-history-username.csv
    const fileName = `leave-history-${currentUser.fullName.toLowerCase().replace(/\s+/g, '-')}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved': return <span className="badge bg-success text-white px-3 py-2 rounded-pill fw-bold small">Approved</span>;
      case 'Rejected': return <span className="badge bg-danger text-white px-3 py-2 rounded-pill fw-bold small">Rejected</span>;
      default: return <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold small">Pending</span>;
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">
      <div className="mb-4 d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-3">
          <div className="bg-white p-2 rounded-3 shadow-sm">
            <FaHistory className="text-primary" />
          </div>
          <div>
            <h4 className="fw-bold mb-0 text-dark">Leave History</h4>
            <p className="text-muted small mb-0">Track all your leave applications and their status</p>
          </div>
        </div>
        
        {userLeaves.length > 0 && (
          <button 
            onClick={handleDownloadCSV}
            className="btn btn-outline-primary d-flex align-items-center gap-2 fw-bold shadow-sm rounded-3 px-3 py-2"
          >
            <FaDownload /> Download Leave History
          </button>
        )}
      </div>

      <div className="card border-0 rounded-4 shadow-sm bg-white overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr className="small text-uppercase fw-bold text-secondary border-bottom">
                <th className="px-4 py-3 border-0">Leave Type</th>
                <th className="px-4 py-3 border-0">Applied On</th>
                <th className="px-4 py-3 border-0">From Date</th>
                <th className="px-4 py-3 border-0">To Date</th>
                <th className="px-4 py-3 border-0 text-center">Total Days</th>
                <th className="px-4 py-3 border-0 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="border-0">
              {userLeaves.length > 0 ? (
                userLeaves.map((l) => (
                  <tr key={l.id} className="border-bottom border-light">
                    <td className="px-4 py-3 fw-bold text-dark">{l.leaveType}</td>
                    <td className="px-4 py-3 text-muted small">{formatDate(l.appliedOn)}</td>
                    <td className="px-4 py-3 text-dark small fw-medium">{formatDate(l.fromDate)}</td>
                    <td className="px-4 py-3 text-dark small fw-medium">{formatDate(l.toDate)}</td>
                    <td className="px-4 py-3 text-center fw-bold text-primary">{l.totalDays}</td>
                    <td className="px-4 py-3 text-center">
                      {getStatusBadge(l.status)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-5 text-center text-muted fw-medium">
                    <div className="mb-2 fs-4">📂</div>
                    No leave records found in your history.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffLeaveHistory;
