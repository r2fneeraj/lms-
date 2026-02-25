export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export type LeaveType = 'Casual Leave (CL)' | 'Medical Leave (ML)' | 'Duty Leave (DL)' | 'Leave Without Pay (LWP)';

export interface LeaveRequest {
  id: string;
  userId: string; // Linking to user email or ID
  staffName: string;
  staffEmail: string;
  leaveType: LeaveType;
  appliedOn: string;
  fromDate: string;
  toDate: string;
  totalDays: number; // This will store the calculated working days
  reason: string;
  status: LeaveStatus;
  medicalCertificate?: string; // Base64 string or URL
}

export type UserRole = 'staff' | 'admin';

export interface User {
  userId?: string;
  fullName: string;
  email: string;
  password?: string;
  role: UserRole;
  mobile?: string;
  mobileNumber?: string;
  department?: string;
  designation?: string;
  joiningDate?: string;
  accountStatus?: 'Active' | 'Inactive' | 'Suspended';
  leaveBalance: {
    casual: number;
    medical: number;
  };
  lastResetMonth: number;
  lastResetYear: number;
}
