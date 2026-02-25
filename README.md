# Staff Leave Management System (LMS)

A modern, professional, and responsive Staff Leave Management System (LMS) built with React 18, TypeScript, and Bootstrap 5.

## 🚀 Features

- **User Authentication**: Secure Login and Registration for both Staff and Admin roles.
- **Staff Dashboard**: 
  - Apply for various types of leaves.
  - View personal leave history with real-time status updates.
  - Clean and intuitive user interface.
- **Admin Dashboard**:
  - Comprehensive Approval Panel for managing leave requests.
  - Employee Management and Statistics.
  - Visual Analytics using Chart.js for leave utilization and distribution.
- **Modern UI**:
  - Responsive design using Bootstrap 5.
  - Google-style Floating Labels for a professional look.
  - Role-based navigation and access control.
- **Data Persistence**: Uses Browser LocalStorage for demo data storage.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: Bootstrap 5, Vanilla CSS
- **Routing**: React Router v6
- **Icons**: React Icons (FontAwesome)
- **Charts**: Chart.js with `react-chartjs-2`

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd staff-leave-management-system
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`.

## 📂 Project Structure Overview

- `src/components/`: Reusable UI components like `Navbar`, `DashboardLayout`.
- `src/pages/`: Core application pages organized by role (`staff`, `admin`).
- `src/context/`: `LeaveContext` for state management.
- `src/routes/`: `AppRoutes` for navigation and protected routes.
- `src/types/`: TypeScript definitions and interfaces.
- `src/assets/`: Static assets and images.

## 📝 Note

This is a **Frontend-only Demo**. Data is stored in the browser's `LocalStorage`. Refreshing the page will persist the data, but clearing the browser cache will reset the application to its initial state.

---
© 2026 Staff Leave Management System
