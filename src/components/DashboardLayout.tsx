import { type ReactNode } from 'react';
import Navbar from './Navbar';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="min-vh-100 bg-light">
      {/* Top Navbar */}
      <Navbar />
      
      {/* Main Content Area */}
      <main className="container-fluid p-3">
        {children}
        
        {/* Footer */}
        <footer className="footer mt-5 py-3 bg-white border-top rounded shadow-sm">
          <div className="container text-center">
            <span className="text-muted small fw-medium">
              © 2026 Staff Leave Management System
            </span>
          </div>
        </footer>
      </main>

      <style>{`
        body { font-family: 'Inter', system-ui, -apple-system, sans-serif; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #cbd5e0; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #a0aec0; }
        .bg-light { background-color: #f8f9fa !important; }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
