import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { LeaveRequest, User, LeaveType } from '../types/Leave';

interface LeaveContextType {
  leaves: LeaveRequest[];
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  publicHolidays: string[];
  addLeave: (leaveData: Omit<LeaveRequest, 'id' | 'status' | 'appliedOn' | 'staffName' | 'staffEmail' | 'totalDays' | 'userId'>) => { success: boolean, message: string };
  approveLeave: (id: string) => void;
  rejectLeave: (id: string) => void;
  calculateWorkingDays: (startDate: string, endDate: string, type: LeaveType) => number;
  checkAndResetBalance: (user: User) => User;
  getStaffOnLeaveToday: () => number;
}

const LeaveContext = createContext<LeaveContextType | undefined>(undefined);

export const LeaveProvider: React.FC<{ children: ReactNode; currentUser: User | null; setCurrentUser: (user: User | null) => void }> = ({
  children,
  currentUser,
  setCurrentUser
}) => {
  const [leaves, setLeaves] = useState<LeaveRequest[]>(() => {
    try {
      const saved = localStorage.getItem('lms_leaves');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const publicHolidays = ["2026-01-26", "2026-08-15", "2026-10-02", "2026-12-25"];

  useEffect(() => {
    localStorage.setItem('lms_leaves', JSON.stringify(leaves));
  }, [leaves]);

  function checkAndResetBalanceInternal(user: User): User {
    if (user.role !== 'staff') return user;

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    let updated = false;
    const newBalance = { ...user.leaveBalance };
    let newResetMonth = user.lastResetMonth;
    let newResetYear = user.lastResetYear;

    if (user.lastResetYear !== currentYear) {
      newBalance.medical = 10;
      newBalance.casual = 5;
      newResetYear = currentYear;
      newResetMonth = currentMonth;
      updated = true;
    } else if (user.lastResetMonth !== currentMonth) {
      newBalance.casual = 5;
      newResetMonth = currentMonth;
      updated = true;
    }

    if (updated) {
      return {
        ...user,
        leaveBalance: newBalance,
        lastResetMonth: newResetMonth,
        lastResetYear: newResetYear
      };
    }
    return user;
  }

  const checkAndResetBalance = (user: User) => {
    const resetUser = checkAndResetBalanceInternal(user);
    if (JSON.stringify(resetUser) !== JSON.stringify(user)) {
      updateUserInStorage(resetUser);
      setCurrentUser(resetUser);
    }
    return resetUser;
  };

  function updateUserInStorage(updatedUser: User) {
    const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
    const updatedUsers = users.map((u: User) => u.email === updatedUser.email ? updatedUser : u);
    localStorage.setItem('lms_users', JSON.stringify(updatedUsers));
  }

  const calculateWorkingDays = (startDate: string, endDate: string, type: LeaveType) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    let count = 0;
    const curDate = new Date(start);

    while (curDate <= end) {
      const dayOfWeek = curDate.getDay();
      const dateString = curDate.toISOString().split('T')[0];
      const isSunday = dayOfWeek === 0;
      const isPublicHoliday = publicHolidays.includes(dateString);

      if (type === 'Casual Leave (CL)') {
        if (!isSunday && !isPublicHoliday) count++;
      } else if (type === 'Medical Leave (ML)') {
        if (!isSunday) count++;
      } else {
        count++;
      }
      curDate.setDate(curDate.getDate() + 1);
    }
    return count;
  };

  const addLeave = (leaveData: Omit<LeaveRequest, 'id' | 'status' | 'appliedOn' | 'staffName' | 'staffEmail' | 'totalDays' | 'userId'>) => {
    if (!currentUser) return { success: false, message: 'Not logged in' };

    const workingDays = calculateWorkingDays(leaveData.fromDate, leaveData.toDate, leaveData.leaveType);

    if (leaveData.leaveType === 'Casual Leave (CL)') {
      if (workingDays > currentUser.leaveBalance.casual) {
        return { success: false, message: `Insufficient balance. Requested: ${workingDays}, Available: ${currentUser.leaveBalance.casual}` };
      }
    } else if (leaveData.leaveType === 'Medical Leave (ML)') {
      if (workingDays > currentUser.leaveBalance.medical) {
        return { success: false, message: `Insufficient balance. Requested: ${workingDays}, Available: ${currentUser.leaveBalance.medical}` };
      }
    }

    const newLeave: LeaveRequest = {
      ...leaveData,
      id: `L${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Pending',
      appliedOn: new Date().toISOString().split('T')[0],
      staffName: currentUser.fullName,
      staffEmail: currentUser.email,
      userId: currentUser.email,
      totalDays: workingDays
    };

    setLeaves(prev => [newLeave, ...prev]);
    return { success: true, message: 'Leave applied successfully' };
  };

  const approveLeave = (id: string) => {
    setLeaves(prev => {
      const leave = prev.find(l => l.id === id);
      if (!leave || leave.status !== 'Pending') return prev;

      const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
      const userIndex = users.findIndex((u: User) => u.email === leave.staffEmail);

      if (userIndex !== -1) {
        const user = users[userIndex];
        if (leave.leaveType === 'Casual Leave (CL)') {
          user.leaveBalance.casual = Math.max(0, user.leaveBalance.casual - leave.totalDays);
        } else if (leave.leaveType === 'Medical Leave (ML)') {
          user.leaveBalance.medical = Math.max(0, user.leaveBalance.medical - leave.totalDays);
        }
        localStorage.setItem('lms_users', JSON.stringify(users));
        if (currentUser?.email === user.email) setCurrentUser({ ...user });
      }

      return prev.map(l => l.id === id ? { ...l, status: 'Approved' } : l);
    });
  };

  const rejectLeave = (id: string) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: 'Rejected' } : l));
  };

  const getStaffOnLeaveToday = () => {
    const today = new Date().toISOString().split('T')[0];
    return leaves.filter(leave => {
      return leave.status === 'Approved' &&
             today >= leave.fromDate &&
             today <= leave.toDate;
    }).length;
  };

  return (
    <LeaveContext.Provider value={{
      leaves, currentUser, setCurrentUser, publicHolidays, addLeave, approveLeave, rejectLeave,
      calculateWorkingDays, checkAndResetBalance, getStaffOnLeaveToday
    }}>
      {children}
    </LeaveContext.Provider>
  );
};

export const useLeave = () => {
  const context = useContext(LeaveContext);
  if (!context) throw new Error('useLeave must be used within LeaveProvider');
  return context;
};
