import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { ArrowLeftIcon, PlusIcon, CalendarIcon } from '@heroicons/react/24/outline';

function StaffMarkAttendance() {
	const [students, setStudents] = useState([]);
	const [attendance, setAttendance] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [showForm, setShowForm] = useState(false);
	const [formData, setFormData] = useState({
		studentId: '',
		date: new Date().toISOString().split('T')[0],
		status: 'present',
		subject: '',
		remarks: ''
	});
	const [submitting, setSubmitting] = useState(false);
	const [filters, setFilters] = useState({
		date: new Date().toISOString().split('T')[0],
		subject: ''
	});
	const navigate = useNavigate();

	useEffect(() => {
		fetchStudents();
		fetchAttendance();
	}, []);

	const fetchStudents = async () => {
		try {
			const { data } = await api.get('/staff/students');
			setStudents(data);
		} catch (e) {
			console.error('Error fetching students:', e);
		}
	};

	const fetchAttendance = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/staff/attendance', { params: filters });
			setAttendance(data);
		} catch (e) {
			setError(e?.response?.data?.message || e.message);
		} finally {
			setLoading(false);
		}
	};

	const handleFormChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setSubmitting(true);
		try {
			await api.post('/staff/attendance', formData);
			setShowForm(false);
			setFormData({
				studentId: '',
				date: new Date().toISOString().split('T')[0],
				status: 'present',
				subject: '',
				remarks: ''
			});
			await fetchAttendance();
		} catch (e) {
			alert(e?.response?.data?.message || e.message);
		} finally {
			setSubmitting(false);
		}
	};

	const handleFilterChange = (e) => {
		setFilters({
			...filters,
			[e.target.name]: e.target.value
		});
	};

	const handleFilterSubmit = (e) => {
		e.preventDefault();
		fetchAttendance();
	};

	const getStatusColor = (status) => {
		switch (status) {
			case 'present': return 'bg-green-100 text-green-800';
			case 'absent': return 'bg-red-100 text-red-800';
			case 'late': return 'bg-yellow-100 text-yellow-800';
			default: return 'bg-gray-100 text-gray-800';
		}
	};

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<header className="bg-white shadow">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-6">
						<div className="flex items-center">
							<button
								onClick={() => navigate('/staff/dashboard')}
								className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
							>
								<ArrowLeftIcon className="h-6 w-6" />
							</button>
							<h1 className="text-2xl font-bold text-gray-900">Mark Attendance</h1>
						</div>
						<button
							onClick={() => setShowForm(true)}
							className="btn-primary"
						>
							<PlusIcon className="h-5 w-5" />
							Mark Attendance
						</button>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
				<div className="px-4 py-6 sm:px-0">
					{/* Filters */}
					<div className="bg-white shadow rounded-lg p-6 mb-6">
						<form onSubmit={handleFilterSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
							<div>
								<label className="label" htmlFor="date">Date</label>
								<input
									id="date"
									name="date"
									type="date"
									value={filters.date}
									onChange={handleFilterChange}
									className="input"
								/>
							</div>
							<div>
								<label className="label" htmlFor="subject">Subject</label>
								<input
									id="subject"
									name="subject"
									type="text"
									value={filters.subject}
									onChange={handleFilterChange}
									placeholder="Filter by subject"
									className="input"
								/>
							</div>
							<div className="flex items-end">
								<button type="submit" className="btn-primary w-full">Filter</button>
							</div>
						</form>
					</div>

					{/* Attendance Records */}
					<div className="bg-white shadow overflow-hidden sm:rounded-md">
						{loading ? (
							<div className="p-6 text-center">Loading...</div>
						) : error ? (
							<div className="p-6 text-center text-red-600">{error}</div>
						) : attendance.length === 0 ? (
							<div className="p-6 text-center text-gray-500">No attendance records found</div>
						) : (
							<div className="overflow-x-auto">
								<table className="min-w-full divide-y divide-gray-200">
									<thead className="bg-gray-50">
										<tr>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remarks</th>
										</tr>
									</thead>
									<tbody className="bg-white divide-y divide-gray-200">
										{attendance.map((record) => (
											<tr key={record._id}>
												<td className="px-6 py-4 whitespace-nowrap">
													<div>
														<div className="text-sm font-medium text-gray-900">{record.student.name}</div>
														<div className="text-sm text-gray-500">{record.student.enrollmentNumber}</div>
													</div>
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
													{record.subject}
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
													{new Date(record.date).toLocaleDateString()}
												</td>
												<td className="px-6 py-4 whitespace-nowrap">
													<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
														{record.status}
													</span>
												</td>
												<td className="px-6 py-4 text-sm text-gray-500">
													{record.remarks || '-'}
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						)}
					</div>
				</div>
			</main>

			{/* Attendance Form Modal */}
			{showForm && (
				<div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
					<div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
						<div className="mt-3">
							<div className="flex items-center justify-between mb-4">
								<h3 className="text-lg font-medium text-gray-900">Mark Attendance</h3>
								<button
									onClick={() => setShowForm(false)}
									className="text-gray-400 hover:text-gray-600"
								>
									×
								</button>
							</div>
							<form onSubmit={handleSubmit} className="space-y-4">
								<div>
									<label className="label" htmlFor="studentId">Student *</label>
									<select
										id="studentId"
										name="studentId"
										required
										value={formData.studentId}
										onChange={handleFormChange}
										className="input"
									>
										<option value="">Select Student</option>
										{students.map((student) => (
											<option key={student._id} value={student._id}>
												{student.name} ({student.enrollmentNumber})
											</option>
										))}
									</select>
								</div>
								<div>
									<label className="label" htmlFor="subject">Subject *</label>
									<input
										id="subject"
										name="subject"
										type="text"
										required
										value={formData.subject}
										onChange={handleFormChange}
										placeholder="Enter subject name"
										className="input"
									/>
								</div>
								<div>
									<label className="label" htmlFor="date">Date *</label>
									<input
										id="date"
										name="date"
										type="date"
										required
										value={formData.date}
										onChange={handleFormChange}
										className="input"
									/>
								</div>
								<div>
									<label className="label" htmlFor="status">Status *</label>
									<select
										id="status"
										name="status"
										required
										value={formData.status}
										onChange={handleFormChange}
										className="input"
									>
										<option value="present">Present</option>
										<option value="absent">Absent</option>
										<option value="late">Late</option>
									</select>
								</div>
								<div>
									<label className="label" htmlFor="remarks">Remarks</label>
									<textarea
										id="remarks"
										name="remarks"
										rows={3}
										value={formData.remarks}
										onChange={handleFormChange}
										placeholder="Optional remarks"
										className="input"
									/>
								</div>
								<div className="flex justify-end space-x-2">
									<button
										type="button"
										onClick={() => setShowForm(false)}
										className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
									>
										Cancel
									</button>
									<button
										type="submit"
										disabled={submitting}
										className="btn-primary"
									>
										{submitting ? 'Saving...' : 'Save'}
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

export default StaffMarkAttendance;
