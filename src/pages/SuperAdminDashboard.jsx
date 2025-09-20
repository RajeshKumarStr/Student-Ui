import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { 
	UsersIcon, 
	AcademicCapIcon, 
	UserGroupIcon,
	ChartBarIcon,
	ArrowRightIcon,
	ArrowLeftIcon
} from '@heroicons/react/24/outline';
import api from '../services/api.js';

function SuperAdminDashboard() {
	const { user, logout } = useAuth();
	const navigate = useNavigate();
	const [stats, setStats] = useState({
		totalUsers: 0,
		students: 0,
		staff: 0,
		activeUsers: 0
	});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	useEffect(() => {
		fetchStats();
	}, []);

	const fetchStats = async () => {
		try {
			console.log('Fetching stats from super admin API...');
			const response = await api.get('/superadmin/users');
			console.log('API Response:', response.data);
			const users = response.data;
			
			const stats = {
				totalUsers: users.length,
				students: users.filter(u => u.role === 'student').length,
				staff: users.filter(u => u.role === 'staff').length,
				activeUsers: users.filter(u => u.isActive).length
			};
			
			console.log('Calculated stats:', stats);
			setStats(stats);
		} catch (error) {
			console.error('Error fetching stats:', error);
			console.error('Error details:', error.response?.data);
			setError(error.response?.data?.message || error.message || 'Failed to fetch data');
			// Set default stats on error
			setStats({
				totalUsers: 0,
				students: 0,
				staff: 0,
				activeUsers: 0
			});
		} finally {
			setLoading(false);
		}
	};

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	const statCards = [
		{
			name: 'Total Users',
			value: stats.totalUsers,
			icon: UsersIcon,
			color: 'bg-blue-500'
		},
		{
			name: 'Students',
			value: stats.students,
			icon: AcademicCapIcon,
			color: 'bg-green-500'
		},
		{
			name: 'Staff',
			value: stats.staff,
			icon: UserGroupIcon,
			color: 'bg-purple-500'
		},
		{
			name: 'Active Users',
			value: stats.activeUsers,
			icon: ChartBarIcon,
			color: 'bg-emerald-500'
		}
	];

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
					<p className="mt-4 text-gray-600">Loading dashboard...</p>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<div className="bg-white shadow">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-6">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
							<p className="mt-1 text-sm text-gray-500">
								Manage all users, students, and staff in the system
							</p>
						</div>
						<div className="flex items-center space-x-4">
							<div className="text-right">
								<p className="text-sm text-gray-500">Welcome back,</p>
								<p className="text-lg font-semibold text-gray-900">Super Admin</p>
							</div>
							<button
								onClick={handleLogout}
								className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
							>
								Logout
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Main Content */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Error Message */}
				{error && (
					<div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
						<div className="flex">
							<div className="ml-3">
								<h3 className="text-sm font-medium text-red-800">Error</h3>
								<div className="mt-2 text-sm text-red-700">{error}</div>
								<div className="mt-4">
									<button
										onClick={() => {
											setError('');
											fetchStats();
										}}
										className="bg-red-100 px-3 py-2 rounded-md text-sm font-medium text-red-800 hover:bg-red-200"
									>
										Retry
									</button>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
					{statCards.map((card) => (
						<div key={card.name} className="bg-white rounded-lg shadow p-6">
							<div className="flex items-center">
								<div className={`p-3 rounded-md ${card.color}`}>
									<card.icon className="h-6 w-6 text-white" />
								</div>
								<div className="ml-4">
									<p className="text-sm font-medium text-gray-500">{card.name}</p>
									<p className="text-2xl font-semibold text-gray-900">{card.value}</p>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Quick Actions */}
				<div className="bg-white rounded-lg shadow">
					<div className="px-6 py-4 border-b border-gray-200">
						<h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
					</div>
					<div className="p-6">
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							<button
								onClick={() => navigate('/superadmin/students')}
								className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left w-full"
							>
								<AcademicCapIcon className="h-8 w-8 text-green-600" />
								<div className="ml-4 flex-1">
									<h3 className="text-sm font-medium text-gray-900">Manage Students</h3>
									<p className="text-sm text-gray-500">Add, edit, or remove students</p>
								</div>
								<ArrowRightIcon className="h-5 w-5 text-gray-400" />
							</button>

							<button
								onClick={() => navigate('/superadmin/staff')}
								className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left w-full"
							>
								<UserGroupIcon className="h-8 w-8 text-purple-600" />
								<div className="ml-4 flex-1">
									<h3 className="text-sm font-medium text-gray-900">Manage Staff</h3>
									<p className="text-sm text-gray-500">Add, edit, or remove staff members</p>
								</div>
								<ArrowRightIcon className="h-5 w-5 text-gray-400" />
							</button>

							<button
								onClick={() => navigate('/superadmin/users')}
								className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left w-full"
							>
								<UsersIcon className="h-8 w-8 text-blue-600" />
								<div className="ml-4 flex-1">
									<h3 className="text-sm font-medium text-gray-900">All Users</h3>
									<p className="text-sm text-gray-500">View and manage all user accounts</p>
								</div>
								<ArrowRightIcon className="h-5 w-5 text-gray-400" />
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default SuperAdminDashboard;
