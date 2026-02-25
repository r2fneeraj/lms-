import { useLeave } from '../../context/LeaveContext';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { 
  FaUsers, 
  FaHourglassHalf, 
  FaUserClock, 
} from 'react-icons/fa';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const { leaves, getStaffOnLeaveToday } = useLeave();

  const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
  const staff = users.filter((u: any) => u.role === 'staff');
  const pendingRequests = leaves.filter(l => l.status === 'Pending').length;

  const barData = {
    labels: staff.map((s: any) => s.fullName),
    datasets: [
      {
        label: 'Working Days Taken',
        data: staff.map((s: any) => s.usedLeave),
        backgroundColor: '#0d6efd',
        borderRadius: 6,
        barThickness: 30,
      },
    ],
  };

  return (
    <div className="container-fluid p-3">
      {/* Row 1: 3 Clean Cards */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-3 p-4 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-light text-primary p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                <FaUsers size={24} />
              </div>
              <div>
                <h6 className="text-secondary small fw-medium mb-1">Total Employees</h6>
                <h3 className="fw-bold mb-0">{staff.length}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-3 p-4 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-light text-warning p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                <FaHourglassHalf size={24} />
              </div>
              <div>
                <h6 className="text-secondary small fw-medium mb-1">Pending Requests</h6>
                <h3 className="fw-bold mb-0">{pendingRequests}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-3 p-4 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-light text-info p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                <FaUserClock size={24} />
              </div>
              <div>
                <h6 className="text-secondary small fw-medium mb-1">On Leave Today</h6>
                <h3 className="fw-bold mb-0">{getStaffOnLeaveToday()}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Single Clean Bar Chart */}
      <div className="row">
        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-3 bg-white p-4">
            <h6 className="fw-bold mb-4 text-dark small text-uppercase">
              Leave Distribution
            </h6>
            <div style={{ height: '350px' }}>
              <Bar 
                data={barData} 
                options={{ 
                  maintainAspectRatio: false,
                  scales: { 
                    y: { 
                      beginAtZero: true, 
                      grid: { color: '#f8f9fa' },
                      border: { display: false }
                    }, 
                    x: { 
                      grid: { display: false },
                      border: { display: false }
                    } 
                  },
                  plugins: { 
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: '#1a1d21',
                      padding: 12,
                      cornerRadius: 8,
                    }
                  }
                }} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
