import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Unauthorized from './pages/Unauthorized.jsx';
import Students from './pages/Students.jsx';
import StaffDashboard from './pages/StaffDashboard.jsx';
import StaffStudents from './pages/StaffStudents.jsx';
import StaffMarkAttendance from './pages/StaffMarkAttendance.jsx';
import StaffManageMarks from './pages/StaffManageMarks.jsx';
import StaffManageGrievances from './pages/StaffManageGrievances.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import StudentAttendance from './pages/StudentAttendance.jsx';
import StudentMarks from './pages/StudentMarks.jsx';
import StudentGrievances from './pages/StudentGrievances.jsx';
import SuperAdminDashboard from './pages/SuperAdminDashboard.jsx';
import SuperAdminStudents from './pages/SuperAdminStudents.jsx';
import SuperAdminStaff from './pages/SuperAdminStaff.jsx';
import SuperAdminUsers from './pages/SuperAdminUsers.jsx';

function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<Routes>
					<Route path="/login" element={<Login />} />
					<Route path="/unauthorized" element={<Unauthorized />} />
					<Route path="/" element={<Navigate to="/login" replace />} />
					<Route path="/students" element={<Students />} />
					
					{/* Staff Routes */}
					<Route path="/staff/dashboard" element={
						<ProtectedRoute allowedRoles={['staff']}>
							<StaffDashboard />
						</ProtectedRoute>
					} />
					<Route path="/staff/students" element={
						<ProtectedRoute allowedRoles={['staff']}>
							<StaffStudents />
						</ProtectedRoute>
					} />
					<Route path="/staff/attendance" element={
						<ProtectedRoute allowedRoles={['staff']}>
							<StaffMarkAttendance />
						</ProtectedRoute>
					} />
					<Route path="/staff/marks" element={
						<ProtectedRoute allowedRoles={['staff']}>
							<StaffManageMarks />
						</ProtectedRoute>
					} />
					<Route path="/staff/grievances" element={
						<ProtectedRoute allowedRoles={['staff']}>
							<StaffManageGrievances />
						</ProtectedRoute>
					} />
					
					{/* Student Routes */}
					<Route path="/student/dashboard" element={
						<ProtectedRoute allowedRoles={['student']}>
							<StudentDashboard />
						</ProtectedRoute>
					} />
					<Route path="/student/attendance" element={
						<ProtectedRoute allowedRoles={['student']}>
							<StudentAttendance />
						</ProtectedRoute>
					} />
					<Route path="/student/marks" element={
						<ProtectedRoute allowedRoles={['student']}>
							<StudentMarks />
						</ProtectedRoute>
					} />
					<Route path="/student/grievances" element={
						<ProtectedRoute allowedRoles={['student']}>
							<StudentGrievances />
						</ProtectedRoute>
					} />
					
					{/* Super Admin Routes */}
					<Route path="/superadmin/dashboard" element={
						<ProtectedRoute allowedRoles={['superadmin']}>
							<SuperAdminDashboard />
						</ProtectedRoute>
					} />
					<Route path="/superadmin/students" element={
						<ProtectedRoute allowedRoles={['superadmin']}>
							<SuperAdminStudents />
						</ProtectedRoute>
					} />
					<Route path="/superadmin/staff" element={
						<ProtectedRoute allowedRoles={['superadmin']}>
							<SuperAdminStaff />
						</ProtectedRoute>
					} />
					<Route path="/superadmin/users" element={
						<ProtectedRoute allowedRoles={['superadmin']}>
							<SuperAdminUsers />
						</ProtectedRoute>
					} />
				</Routes>
			</BrowserRouter>
		</AuthProvider>
	);
}

export default App;
