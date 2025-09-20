import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { ArrowLeftIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

function StaffManageGrievances() {
	const [grievances, setGrievances] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [selectedGrievance, setSelectedGrievance] = useState(null);
	const [responseData, setResponseData] = useState({
		response: '',
		status: 'in_progress'
	});
	const [submitting, setSubmitting] = useState(false);
	const [filters, setFilters] = useState({
		status: '',
		priority: ''
	});
	const navigate = useNavigate();

	useEffect(() => {
		fetchGrievances();
	}, []);

	const fetchGrievances = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/staff/grievances', { params: filters });
			setGrievances(data);
		} catch (e) {
			setError(e?.response?.data?.message || e.message);
		} finally {
			setLoading(false);
		}
	};

	const handleResponseChange = (e) => {
		setResponseData({
			...responseData,
			[e.target.name]: e.target.value
		});
	};

	const handleRespond = async (e) => {
		e.preventDefault();
		if (!selectedGrievance) return;

		setSubmitting(true);
		try {
			await api.put(`/staff/grievances/${selectedGrievance._id}/respond`, responseData);
			setSelectedGrievance(null);
			setResponseData({ response: '', status: 'in_progress' });
			await fetchGrievances();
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
		fetchGrievances();
	};

	const getStatusColor = (status) => {
		switch (status) {
			case 'pending': return 'bg-yellow-100 text-yellow-800';
			case 'in_progress': return 'bg-blue-100 text-blue-800';
			case 'resolved': return 'bg-green-100 text-green-800';
			case 'rejected': return 'bg-red-100 text-red-800';
			default: return 'bg-gray-100 text-gray-800';
		}
	};

	const getPriorityColor = (priority) => {
		switch (priority) {
			case 'high': return 'bg-red-100 text-red-800';
			case 'medium': return 'bg-yellow-100 text-yellow-800';
			case 'low': return 'bg-green-100 text-green-800';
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
							<h1 className="text-2xl font-bold text-gray-900">Manage Grievances</h1>
						</div>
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
								<label className="label" htmlFor="status">Status</label>
								<select
									id="status"
									name="status"
									value={filters.status}
									onChange={handleFilterChange}
									className="input"
								>
									<option value="">All Status</option>
									<option value="pending">Pending</option>
									<option value="in_progress">In Progress</option>
									<option value="resolved">Resolved</option>
									<option value="rejected">Rejected</option>
								</select>
							</div>
							<div>
								<label className="label" htmlFor="priority">Priority</label>
								<select
									id="priority"
									name="priority"
									value={filters.priority}
									onChange={handleFilterChange}
									className="input"
								>
									<option value="">All Priority</option>
									<option value="high">High</option>
									<option value="medium">Medium</option>
									<option value="low">Low</option>
								</select>
							</div>
							<div className="flex items-end">
								<button type="submit" className="btn-primary w-full">Filter</button>
							</div>
						</form>
					</div>

					{/* Grievances List */}
					<div className="bg-white shadow overflow-hidden sm:rounded-md">
						{loading ? (
							<div className="p-6 text-center">Loading...</div>
						) : error ? (
							<div className="p-6 text-center text-red-600">{error}</div>
						) : grievances.length === 0 ? (
							<div className="p-6 text-center text-gray-500">No grievances found</div>
						) : (
							<ul className="divide-y divide-gray-200">
								{grievances.map((grievance) => (
									<li key={grievance._id} className="px-6 py-4">
										<div className="flex items-center justify-between">
											<div className="flex-1 min-w-0">
												<div className="flex items-center justify-between">
													<p className="text-sm font-medium text-gray-900 truncate">
														{grievance.subject}
													</p>
													<div className="flex space-x-2">
														<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(grievance.status)}`}>
															{grievance.status}
														</span>
														<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(grievance.priority)}`}>
															{grievance.priority}
														</span>
													</div>
												</div>
												<div className="mt-1">
													<p className="text-sm text-gray-500">{grievance.description}</p>
												</div>
												<div className="mt-2 flex items-center text-xs text-gray-500">
													<span>Student: {grievance.student.name} ({grievance.student.enrollmentNumber})</span>
													<span className="mx-2">•</span>
													<span>Category: {grievance.category}</span>
													<span className="mx-2">•</span>
													<span>Created: {new Date(grievance.createdAt).toLocaleDateString()}</span>
													{grievance.respondedAt && (
														<>
															<span className="mx-2">•</span>
															<span>Responded: {new Date(grievance.respondedAt).toLocaleDateString()}</span>
														</>
													)}
												</div>
												{grievance.response && (
													<div className="mt-2 p-3 bg-gray-50 rounded-md">
														<p className="text-sm text-gray-700">
															<strong>Response:</strong> {grievance.response}
														</p>
														{grievance.respondedBy && (
															<p className="text-xs text-gray-500 mt-1">
																By: {grievance.respondedBy.name}
															</p>
														)}
													</div>
												)}
											</div>
											<div className="ml-4 flex-shrink-0">
												<button
													onClick={() => setSelectedGrievance(grievance)}
													className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
												>
													<ChatBubbleLeftRightIcon className="h-4 w-4 mr-1" />
													{grievance.status === 'pending' ? 'Respond' : 'Update Response'}
												</button>
											</div>
										</div>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			</main>

			{/* Response Modal */}
			{selectedGrievance && (
				<div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
					<div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
						<div className="mt-3">
							<div className="flex items-center justify-between mb-4">
								<h3 className="text-lg font-medium text-gray-900">Respond to Grievance</h3>
								<button
									onClick={() => {
										setSelectedGrievance(null);
										setResponseData({ response: '', status: 'in_progress' });
									}}
									className="text-gray-400 hover:text-gray-600"
								>
									×
								</button>
							</div>
							
							{/* Grievance Details */}
							<div className="mb-6 p-4 bg-gray-50 rounded-md">
								<h4 className="font-medium text-gray-900">{selectedGrievance.subject}</h4>
								<p className="text-sm text-gray-600 mt-1">{selectedGrievance.description}</p>
								<div className="mt-2 flex space-x-4 text-xs text-gray-500">
									<span>Student: {selectedGrievance.student.name}</span>
									<span>Category: {selectedGrievance.category}</span>
									<span>Priority: {selectedGrievance.priority}</span>
								</div>
							</div>

							<form onSubmit={handleRespond} className="space-y-4">
								<div>
									<label className="label" htmlFor="status">Status *</label>
									<select
										id="status"
										name="status"
										required
										value={responseData.status}
										onChange={handleResponseChange}
										className="input"
									>
										<option value="in_progress">In Progress</option>
										<option value="resolved">Resolved</option>
										<option value="rejected">Rejected</option>
									</select>
								</div>
								<div>
									<label className="label" htmlFor="response">Response *</label>
									<textarea
										id="response"
										name="response"
										rows={6}
										required
										value={responseData.response}
										onChange={handleResponseChange}
										placeholder="Enter your response to the student..."
										className="input"
									/>
								</div>
								<div className="flex justify-end space-x-2">
									<button
										type="button"
										onClick={() => {
											setSelectedGrievance(null);
											setResponseData({ response: '', status: 'in_progress' });
										}}
										className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
									>
										Cancel
									</button>
									<button
										type="submit"
										disabled={submitting}
										className="btn-primary"
									>
										{submitting ? 'Sending...' : 'Send Response'}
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

export default StaffManageGrievances;
