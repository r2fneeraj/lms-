import { useState, useEffect, useRef } from 'react';
import { useLeave } from '../../context/LeaveContext';
import { FaPaperPlane, FaExclamationCircle, FaFileUpload, FaFileAlt, FaTimes } from 'react-icons/fa';
import type { LeaveType } from '../../types/Leave';

const ApplyLeave = () => {
  const { addLeave, calculateWorkingDays, currentUser } = useLeave();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    leaveType: 'Casual Leave (CL)' as LeaveType,
    fromDate: '',
    toDate: '',
    reason: ''
  });
  const [medicalCertificate, setMedicalCertificate] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [workingDays, setWorkingDays] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (formData.fromDate && formData.toDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const start = new Date(formData.fromDate);
      
      if (start < today) {
        setWorkingDays(0);
        setError('Leave cannot be applied for past dates.');
      } else if (new Date(formData.fromDate) > new Date(formData.toDate)) {
        setWorkingDays(0);
        setError('From Date cannot be later than To Date');
      } else {
        const days = calculateWorkingDays(formData.fromDate, formData.toDate, formData.leaveType);
        setWorkingDays(days);
        setError('');
      }
    } else {
      setWorkingDays(0);
    }
  }, [formData.fromDate, formData.toDate, formData.leaveType, calculateWorkingDays]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit for localStorage
        setError('File size exceeds 2MB limit. Please upload a smaller file.');
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }

      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setMedicalCertificate(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFile = () => {
    setMedicalCertificate(null);
    setFileName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (workingDays === 0) {
      setError('Selected dates have no valid working days');
      return;
    }

    if (formData.leaveType === 'Medical Leave (ML)' && !medicalCertificate) {
      setError('Medical certificate is required for medical leave requests.');
      return;
    }

    if (formData.reason.trim().length < 10) {
      setError('Please provide a more detailed reason (at least 10 characters).');
      return;
    }

    const result = addLeave({
      leaveType: formData.leaveType,
      fromDate: formData.fromDate,
      toDate: formData.toDate,
      reason: formData.reason,
      medicalCertificate: medicalCertificate || undefined
    });

    if (result.success) {
      setSuccess(result.message);
      setFormData({
        leaveType: 'Casual Leave (CL)',
        fromDate: '',
        toDate: '',
        reason: ''
      });
      setMedicalCertificate(null);
      setFileName('');
      setWorkingDays(0);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } else {
      setError(result.message);
    }
  };

  if (!currentUser) return <div className="p-5 text-center">Loading...</div>;

  return (
    <div className="container-fluid p-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
            <div className="card-header bg-primary py-4 text-center border-0">
              <h4 className="fw-bold text-white mb-1">Apply for Leave</h4>
              <p className="text-white-50 small mb-0">Submit your leave request for approval</p>
            </div>
            
            <div className="card-body p-4 p-md-5">
              {error && (
                <div className="alert alert-danger border-0 rounded-3 d-flex align-items-center gap-2 small fw-medium mb-4">
                  <FaExclamationCircle /> {error}
                </div>
              )}
              {success && (
                <div className="alert alert-success border-0 rounded-3 d-flex align-items-center gap-2 small fw-medium mb-4">
                  <FaPaperPlane className="small" /> {success}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-12">
                    <label className="form-label fw-bold text-dark small text-uppercase">Leave Type</label>
                    <select 
                      className="form-select border shadow-none p-3 rounded-3 fw-medium"
                      value={formData.leaveType}
                      onChange={(e) => setFormData({...formData, leaveType: e.target.value as LeaveType})}
                      required
                    >
                      <option value="Casual Leave (CL)">Casual Leave (CL) - (5 days/month)</option>
                      <option value="Medical Leave (ML)">Medical Leave (ML) - (10 days/year)</option>
                      <option value="Duty Leave (DL)">Duty Leave (DL)</option>
                      <option value="Leave Without Pay (LWP)">Leave Without Pay (LWP)</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-bold text-dark small text-uppercase">From Date</label>
                    <input 
                      type="date" 
                      className="form-control border shadow-none p-3 rounded-3 fw-medium"
                      value={formData.fromDate}
                      onChange={(e) => setFormData({...formData, fromDate: e.target.value})}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-bold text-dark small text-uppercase">To Date</label>
                    <input 
                      type="date" 
                      className="form-control border shadow-none p-3 rounded-3 fw-medium"
                      value={formData.toDate}
                      onChange={(e) => setFormData({...formData, toDate: e.target.value})}
                      required
                    />
                  </div>

                  {formData.leaveType === 'Medical Leave (ML)' && (
                    <div className="col-12">
                      <label className="form-label fw-bold text-dark small text-uppercase d-flex justify-content-between">
                        Medical Certificate <span className="text-danger">*Required</span>
                      </label>
                      <div 
                        className={`border border-2 border-dashed rounded-4 p-4 text-center cursor-pointer ${medicalCertificate ? 'bg-light border-primary' : 'bg-white'}`}
                        onClick={() => !medicalCertificate && fileInputRef.current?.click()}
                        style={{ borderStyle: 'dashed', cursor: medicalCertificate ? 'default' : 'pointer' }}
                      >
                        <input 
                          type="file" 
                          className="d-none" 
                          ref={fileInputRef}
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleFileChange}
                        />
                        
                        {!medicalCertificate ? (
                          <>
                            <FaFileUpload size={40} className="text-muted mb-3 opacity-50" />
                            <p className="mb-1 fw-bold text-dark small">Click to upload medical certificate</p>
                            <p className="mb-0 text-muted" style={{ fontSize: '12px' }}>Supported: PDF, JPG, PNG (Max 2MB)</p>
                          </>
                        ) : (
                          <div className="d-flex align-items-center justify-content-center gap-3">
                            <div className="bg-primary bg-opacity-10 p-3 rounded-circle text-primary">
                              <FaFileAlt size={24} />
                            </div>
                            <div className="text-start">
                              <p className="mb-0 fw-bold text-dark small text-truncate" style={{ maxWidth: '200px' }}>{fileName}</p>
                              <p className="mb-0 text-success small fw-semibold">File uploaded successfully</p>
                            </div>
                            <button 
                              type="button" 
                              className="btn btn-sm btn-outline-danger border-0 rounded-circle ms-2"
                              onClick={(e) => { e.stopPropagation(); removeFile(); }}
                            >
                              <FaTimes />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {workingDays > 0 && (
                    <div className="col-12">
                      <div className="p-3 bg-primary bg-opacity-10 rounded-3 border border-primary border-opacity-10 d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="fw-bold text-primary mb-0 small">Calculated Working Days</h6>
                          <p className="mb-0 text-muted" style={{ fontSize: '11px' }}>Excluding Sundays/Public Holidays where applicable</p>
                        </div>
                        <h3 className="fw-bold text-primary mb-0">{workingDays}</h3>
                      </div>
                    </div>
                  )}

                  <div className="col-12">
                    <label className="form-label fw-bold text-dark small text-uppercase">Reason for Leave</label>
                    <textarea 
                      className="form-control border shadow-none p-3 rounded-3 fw-medium"
                      rows={4}
                      placeholder="Please provide a brief reason..."
                      value={formData.reason}
                      onChange={(e) => setFormData({...formData, reason: e.target.value})}
                      required
                    ></textarea>
                  </div>

                  <div className="col-12 mt-5">
                    <button type="submit" className="btn btn-primary w-100 py-3 fw-bold rounded-3 shadow-sm d-flex align-items-center justify-content-center gap-2">
                      <FaPaperPlane /> SUBMIT REQUEST
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeave;

