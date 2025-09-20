import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { 
	PlusIcon, 
	PencilIcon, 
	TrashIcon,
	UserPlusIcon,
	MagnifyingGlassIcon,
	ArrowLeftIcon,
	ArrowPathIcon
} from '@heroicons/react/24/outline';
import api from '../services/api.js';

function SuperAdminStudents() {
	const { user, logout } = useAuth();
	const navigate = useNavigate();
	const [students, setStudents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [showForm, setShowForm] = useState(false);
	const [editingStudent, setEditingStudent] = useState(null);
	const [searchTerm, setSearchTerm] = useState('');

	const [formData, setFormData] = useState({
		enrollmentNumber: '',
		name: '',
		email: '',
		dateOfBirth: '',
		course: '',
		year: '',
		phone: '',
		address: '',
		parentName: '',
		parentPhone: ''
	});

	useEffect(() => {
		fetchStudents();
	}, []);

	const fetchStudents = async () => {
		try {
			console.log('Fetching students from super admin API...');
			const response = await api.get('/superadmin/users?role=student');
			console.log('Students API Response:', response.data);
			setStudents(response.data);
		} catch (error) {
			console.error('Error fetching students:', error);
			console.error('Error details:', error.response?.data);
			// Set empty array on error
			setStudents([]);
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			if (editingStudent) {
				await api.put(`/superadmin/students/${editingStudent.profileId._id}`, formData);
			} else {
				await api.post('/superadmin/students', formData);
			}
			setShowForm(false);
			setEditingStudent(null);
			resetForm();
			fetchStudents();
		} catch (error) {
			console.error('Error saving student:', error);
		}
	};

	const handleEdit = (student) => {
		setEditingStudent(student);
		setFormData({
			enrollmentNumber: student.profileId?.enrollmentNumber || '',
			name: student.profileId?.name || '',
			email: student.profileId?.email || '',
			dateOfBirth: student.profileId?.dateOfBirth || '',
			course: student.profileId?.course || '',
			year: student.profileId?.year || '',
			phone: student.profileId?.phone || '',
			address: student.profileId?.address || '',
			parentName: student.profileId?.parentName || '',
			parentPhone: student.profileId?.parentPhone || ''
		});
		setShowForm(true);
	};

	const handleDelete = async (student) => {
		if (window.confirm('Are you sure you want to deactivate this student?')) {
			try {
				await api.delete(`/superadmin/users/${student._id}`);
				fetchStudents();
			} catch (error) {
				console.error('Error deactivating student:', error);
			}
		}
	};

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	const resetForm = () => {
		setFormData({
			enrollmentNumber: '',
			name: '',
			email: '',
			dateOfBirth: '',
			course: '',
			year: '',
			phone: '',
			address: '',
			parentName: '',
			parentPhone: ''
		});
	};

	const filteredStudents = students.filter(student =>
		student.profileId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
		student.profileId?.enrollmentNumber?.toLowerCase().includes(searchTerm.toLowerCase())
	);

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
					<p className="mt-4 text-gray-600">Loading students...</p>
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
								<h1 className="text-2xl font-bold text-gray-900">Manage Students</h1>
								<p className="mt-1 text-sm text-gray-500">
									Add, edit, or remove student accounts
								</p>
							</div>
						</div>
						<div className="flex items-center space-x-4">
							<button
								onClick={() => {
									setEditingStudent(null);
									resetForm();
									setShowForm(true);
								}}
								className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700"
							>
								<PlusIcon className="h-4 w-4 mr-2" />
								Add Student
							</button>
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
				{/* Search */}
				<div className="mb-6">
					<div className="relative">
						<MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
						<input
							type="text"
							placeholder="Search students..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 w-full max-w-md"
						/>
					</div>
				</div>

				{/* Students Table */}
				<div className="bg-white shadow rounded-lg overflow-hidden">
					<table className="min-w-full divide-y divide-gray-200">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Student
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Enrollment
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Course
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Year
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Status
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{filteredStudents.map((student) => (
								<tr key={student._id}>
									<td className="px-6 py-4 whitespace-nowrap">
										<div>
											<div className="text-sm font-medium text-gray-900">
												{student.profileId?.name || 'N/A'}
											</div>
											<div className="text-sm text-gray-500">
												{student.profileId?.email || 'N/A'}
											</div>
										</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
										{student.profileId?.enrollmentNumber || 'N/A'}
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
										{student.profileId?.course || 'N/A'}
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
										{student.profileId?.year || 'N/A'}
									</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
											student.isActive 
												? 'bg-green-100 text-green-800' 
												: 'bg-red-100 text-red-800'
										}`}>
											{student.isActive ? 'Active' : 'Inactive'}
										</span>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
										<div className="flex space-x-2">
											<button
												onClick={() => handleEdit(student)}
												className="text-emerald-600 hover:text-emerald-900"
											>
												<PencilIcon className="h-4 w-4" />
											</button>
											<button
												onClick={() => handleDelete(student)}
												className="text-red-600 hover:text-red-900"
											>
												<TrashIcon className="h-4 w-4" />
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{/* Student Form Modal */}
			{showForm && (
				<div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
					<div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
						<div className="mt-3">
							<div className="flex justify-between items-center mb-4">
								<h3 className="text-lg font-medium text-gray-900">
									{editingStudent ? 'Edit Student' : 'Add New Student'}
								</h3>
								<button
									onClick={() => {
										setShowForm(false);
										setEditingStudent(null);
										resetForm();
									}}
									className="text-gray-400 hover:text-gray-600"
								>
									<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
									</svg>
								</button>
							</div>

							<form onSubmit={handleSubmit} className="space-y-4">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Enrollment Number
										</label>
										<input
											type="text"
											required
											value={formData.enrollmentNumber}
											onChange={(e) => setFormData({...formData, enrollmentNumber: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										/>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Full Name
										</label>
										<input
											type="text"
											required
											value={formData.name}
											onChange={(e) => setFormData({...formData, name: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										/>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Email
										</label>
										<input
											type="email"
											required
											value={formData.email}
											onChange={(e) => setFormData({...formData, email: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										/>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Date of Birth
										</label>
										<input
											type="date"
											required
											value={formData.dateOfBirth}
											onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										/>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Course
										</label>
										<input
											type="text"
											required
											value={formData.course}
											onChange={(e) => setFormData({...formData, course: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										/>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Year
										</label>
										<select
											required
											value={formData.year}
											onChange={(e) => setFormData({...formData, year: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										>
											<option value="">Select Year</option>
											<option value="1">1st Year</option>
											<option value="2">2nd Year</option>
											<option value="3">3rd Year</option>
											<option value="4">4th Year</option>
										</select>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Phone
										</label>
										<input
											type="tel"
											value={formData.phone}
											onChange={(e) => setFormData({...formData, phone: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										/>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Parent Name
										</label>
										<input
											type="text"
											value={formData.parentName}
											onChange={(e) => setFormData({...formData, parentName: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										/>
									</div>
									<div>
										<label className="block text-sm font-medium text-gray-700">
											Parent Phone
										</label>
										<input
											type="tel"
											value={formData.parentPhone}
											onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
											className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
										/>
									</div>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700">
										Address
									</label>
									<textarea
										value={formData.address}
										onChange={(e) => setFormData({...formData, address: e.target.value})}
										rows={3}
										className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
									/>
								</div>

								<div className="flex justify-end space-x-3 pt-4">
									<button
										type="button"
										onClick={() => {
											setShowForm(false);
											setEditingStudent(null);
											resetForm();
										}}
										className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
									>
										Cancel
									</button>
									<button
										type="submit"
										className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700"
									>
										{editingStudent ? 'Update Student' : 'Add Student'}
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

export default SuperAdminStudents;
