import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { 
	PencilIcon, 
	TrashIcon,
	MagnifyingGlassIcon,
	ArrowPathIcon,
	ArrowLeftIcon
} from '@heroicons/react/24/outline';
import api from '../services/api.js';

function SuperAdminUsers() {
	const { user, logout } = useAuth();
	const navigate = useNavigate();
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState('');
	const [roleFilter, setRoleFilter] = useState('all');

	useEffect(() => {
		fetchUsers();
	}, []);

	const fetchUsers = async () => {
		try {
			console.log('Fetching users from super admin API...');
			const response = await api.get('/superadmin/users');
			console.log('Users API Response:', response.data);
			setUsers(response.data);
		} catch (error) {
			console.error('Error fetching users:', error);
			console.error('Error details:', error.response?.data);
			// Set empty array on error
			setUsers([]);
		} finally {
			setLoading(false);
		}
	};

	const handleDeactivate = async (user) => {
		if (window.confirm(`Are you sure you want to deactivate ${user.profileId?.name || user.username}?`)) {
			try {
				await api.delete(`/superadmin/users/${user._id}`);
				fetchUsers();
			} catch (error) {
				console.error('Error deactivating user:', error);
			}
		}
	};

	const handleActivate = async (user) => {
		try {
			await api.patch(`/superadmin/users/${user._id}/activate`);
			fetchUsers();
		} catch (error) {
			console.error('Error activating user:', error);
		}
	};

	const handleResetPassword = async (user) => {
		if (window.confirm(`Reset password for ${user.profileId?.name || user.username} to their date of birth?`)) {
			try {
				await api.patch(`/superadmin/users/${user._id}/reset-password`);
				alert('Password reset successfully');
			} catch (error) {
				console.error('Error resetting password:', error);
			}
		}
	};

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	const filteredUsers = users.filter(user => {
		const matchesSearch = 
			user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			user.profileId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			user.profileId?.email?.toLowerCase().includes(searchTerm.toLowerCase());
		
		const matchesRole = roleFilter === 'all' || user.role === roleFilter;
		
		return matchesSearch && matchesRole;
	});

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
					<p className="mt-4 text-gray-600">Loading users...</p>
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
						<div className="flex items-center">
							<button
								onClick={() => navigate('/superadmin/dashboard')}
								className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
							>
								<ArrowLeftIcon className="h-6 w-6" />
							</button>
							<div>
								<h1 className="text-2xl font-bold text-gray-900">All Users</h1>
								<p className="mt-1 text-sm text-gray-500">
									Manage all user accounts in the system
								</p>
							</div>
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

			{/* Main Content */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Filters */}
				<div className="mb-6 flex flex-col sm:flex-row gap-4">
					<div className="relative flex-1">
						<MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
						<input
							type="text"
							placeholder="Search users..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 w-full"
						/>
					</div>
					<select
						value={roleFilter}
						onChange={(e) => setRoleFilter(e.target.value)}
						className="px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
					>
						<option value="all">All Roles</option>
						<option value="student">Students</option>
						<option value="staff">Staff</option>
						<option value="superadmin">Super Admin</option>
					</select>
				</div>

				{/* Users Table */}
				<div className="bg-white shadow rounded-lg overflow-hidden">
					<table className="min-w-full divide-y divide-gray-200">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									User
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Role
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Profile Info
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Status
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Created
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{filteredUsers.map((user) => (
								<tr key={user._id}>
									<td className="px-6 py-4 whitespace-nowrap">
										<div>
											<div className="text-sm font-medium text-gray-900">
												{user.profileId?.name || user.username}
											</div>
											<div className="text-sm text-gray-500">
												{user.profileId?.email || 'No email'}
											</div>
										</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
											user.role === 'superadmin' 
												? 'bg-red-100 text-red-800'
												: user.role === 'staff'
												? 'bg-purple-100 text-purple-800'
												: 'bg-green-100 text-green-800'
										}`}>
											{user.role.charAt(0).toUpperCase() + user.role.slice(1)}
										</span>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
										{user.profileId ? (
											<div>
												{user.role === 'student' && (
													<div>
														<div>Enrollment: {user.profileId.enrollmentNumber}</div>
														<div>Course: {user.profileId.course}</div>
													</div>
												)}
												{user.role === 'staff' && (
													<div>
														<div>Staff ID: {user.profileId.staffId}</div>
														<div>Dept: {user.profileId.department}</div>
													</div>
												)}
											</div>
										) : (
											<span className="text-gray-400">No profile</span>
										)}
									</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
											user.isActive 
												? 'bg-green-100 text-green-800' 
												: 'bg-red-100 text-red-800'
										}`}>
											{user.isActive ? 'Active' : 'Inactive'}
										</span>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
										{new Date(user.createdAt).toLocaleDateString()}
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
										<div className="flex space-x-2">
											{user.isActive ? (
												<button
													onClick={() => handleDeactivate(user)}
													className="text-red-600 hover:text-red-900"
													title="Deactivate"
												>
													<TrashIcon className="h-4 w-4" />
												</button>
											) : (
												<button
													onClick={() => handleActivate(user)}
													className="text-green-600 hover:text-green-900"
													title="Activate"
												>
													<ArrowPathIcon className="h-4 w-4" />
												</button>
											)}
											{user.role !== 'superadmin' && (
												<button
													onClick={() => handleResetPassword(user)}
													className="text-blue-600 hover:text-blue-900"
													title="Reset Password"
												>
													<ArrowPathIcon className="h-4 w-4" />
												</button>
											)}
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}

export default SuperAdminUsers;
