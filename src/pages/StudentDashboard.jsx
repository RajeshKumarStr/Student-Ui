import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { 
	AcademicCapIcon, 
	ClipboardDocumentListIcon,
	ChartBarIcon,
	ExclamationTriangleIcon,
	ArrowRightOnRectangleIcon,
	EyeIcon
} from '@heroicons/react/24/outline';

function StudentDashboard() {
	const { user, logout } = useAuth();
	const navigate = useNavigate();
	const [stats, setStats] = useState({
		attendance: { total: 0, present: 0, percentage: 0 },
		marks: { totalSubjects: 0, average: 0 }
	});

	useEffect(() => {
		fetchStats();
	}, []);

	const fetchStats = async () => {
		try {
			const [attendanceRes, marksRes] = await Promise.all([
				api.get('/student/attendance/summary'),
				api.get('/student/marks/summary')
			]);
			setStats({
				attendance: attendanceRes.data,
				marks: marksRes.data
			});
		} catch (error) {
			console.error('Error fetching stats:', error);
		}
	};

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	const menuItems = [
		{ id: 'attendance', name: 'Attendance Report', icon: ClipboardDocumentListIcon, href: '/student/attendance' },
		{ id: 'marks', name: 'Marks & Results', icon: ChartBarIcon, href: '/student/marks' },
		{ id: 'grievances', name: 'Grievances', icon: ExclamationTriangleIcon, href: '/student/grievances' },
	];

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<header className="bg-white shadow">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-6">
						<div className="flex items-center">
							<AcademicCapIcon className="h-8 w-8 text-emerald-600" />
							<h1 className="ml-2 text-2xl font-bold text-gray-900">Student Dashboard</h1>
						</div>
						<div className="flex items-center space-x-4">
							<span className="text-sm text-gray-700">
								Welcome, {user?.profile?.name || 'Student'}
							</span>
							<button
								onClick={handleLogout}
								className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
							>
								<ArrowRightOnRectangleIcon className="h-4 w-4 mr-1" />
								Logout
							</button>
						</div>
					</div>
				</div>
			</header>

			{/* Stats Cards */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
					<div className="bg-white overflow-hidden shadow rounded-lg">
						<div className="p-5">
							<div className="flex items-center">
								<div className="flex-shrink-0">
									<ClipboardDocumentListIcon className="h-6 w-6 text-gray-400" />
								</div>
								<div className="ml-5 w-0 flex-1">
									<dl>
										<dt className="text-sm font-medium text-gray-500 truncate">Attendance</dt>
										<dd className="text-lg font-medium text-gray-900">{stats.attendance.percentage}%</dd>
									</dl>
								</div>
							</div>
						</div>
						<div className="bg-gray-50 px-5 py-3">
							<div className="text-sm">
								<span className="font-medium text-emerald-600">
									{stats.attendance.present} of {stats.attendance.total} classes
								</span>
							</div>
						</div>
					</div>

					<div className="bg-white overflow-hidden shadow rounded-lg">
						<div className="p-5">
							<div className="flex items-center">
								<div className="flex-shrink-0">
									<ChartBarIcon className="h-6 w-6 text-gray-400" />
								</div>
								<div className="ml-5 w-0 flex-1">
									<dl>
										<dt className="text-sm font-medium text-gray-500 truncate">Average Marks</dt>
										<dd className="text-lg font-medium text-gray-900">{stats.marks.average}%</dd>
									</dl>
								</div>
							</div>
						</div>
						<div className="bg-gray-50 px-5 py-3">
							<div className="text-sm">
								<span className="font-medium text-emerald-600">
									{stats.marks.totalSubjects} subjects
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Navigation */}
			<nav className="bg-white shadow-sm">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex space-x-8">
						{menuItems.map((item) => {
							const Icon = item.icon;
							return (
								<button
									key={item.id}
									onClick={() => navigate(item.href)}
									className="whitespace-nowrap py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm flex items-center"
								>
									<Icon className="h-5 w-5 mr-2" />
									{item.name}
								</button>
							);
						})}
					</div>
				</div>
			</nav>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
				<div className="px-4 py-6 sm:px-0">
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{menuItems.map((item) => {
							const Icon = item.icon;
							return (
								<div
									key={item.id}
									onClick={() => navigate(item.href)}
									className="bg-white overflow-hidden shadow rounded-lg cursor-pointer hover:shadow-md transition-shadow"
								>
									<div className="p-5">
										<div className="flex items-center">
											<div className="flex-shrink-0">
												<Icon className="h-6 w-6 text-gray-400" />
											</div>
											<div className="ml-5 w-0 flex-1">
												<dl>
													<dt className="text-sm font-medium text-gray-500 truncate">
														{item.name}
													</dt>
												</dl>
											</div>
										</div>
									</div>
									<div className="bg-gray-50 px-5 py-3">
										<div className="text-sm">
											<span className="font-medium text-emerald-600 hover:text-emerald-500">
												View details
											</span>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</main>
		</div>
	);
}

export default StudentDashboard;
