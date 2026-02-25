import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { LeaveProvider } from './context/LeaveContext';
import { useAuth } from './context/AuthContext';
import './App.css';

function AppContent() {
  const { currentUser, setCurrentUser } = useAuth();
  
  return (
    <LeaveProvider currentUser={currentUser} setCurrentUser={setCurrentUser}>
      <AppRoutes />
    </LeaveProvider>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="container-fluid p-0">
          <AppContent />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
