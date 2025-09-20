import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { ArrowLeftIcon, PlusIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

function StudentGrievances() {
	const [grievances, setGrievances] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [showForm, setShowForm] = useState(false);
	const [formData, setFormData] = useState({
		subject: '',
		description: '',
		category: 'academic',
		priority: 'medium'
	});
	const [submitting, setSubmitting] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		fetchGrievances();
	}, []);

	const fetchGrievances = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/student/grievances');
			setGrievances(data);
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
			await api.post('/student/grievances', formData);
			setShowForm(false);
			setFormData({ subject: '', description: '', category: 'academic', priority: 'medium' });
			await fetchGrievances();
		} catch (e) {
			alert(e?.response?.data?.message || e.message);
		} finally {
			setSubmitting(false);
		}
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
								onClick={() => navigate('/student/dashboard')}
								className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
							>
								<ArrowLeftIcon className="h-6 w-6" />
							</button>
							<h1 className="text-2xl font-bold text-gray-900">Grievances</h1>
						</div>
						<button
							onClick={() => setShowForm(true)}
							className="btn-primary"
						>
							<PlusIcon className="h-5 w-5" />
							New Grievance
						</button>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
				<div className="px-4 py-6 sm:px-0">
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
										</div>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			</main>

			{/* Grievance Form Modal */}
			{showForm && (
				<div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
					<div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
						<div className="mt-3">
							<div className="flex items-center justify-between mb-4">
								<h3 className="text-lg font-medium text-gray-900">New Grievance</h3>
								<button
									onClick={() => setShowForm(false)}
									className="text-gray-400 hover:text-gray-600"
								>
									<ExclamationTriangleIcon className="h-6 w-6" />
								</button>
							</div>
							<form onSubmit={handleSubmit} className="space-y-4">
								<div>
									<label className="label" htmlFor="subject">Subject</label>
									<input
										id="subject"
										name="subject"
										type="text"
										required
										value={formData.subject}
										onChange={handleFormChange}
										className="input"
									/>
								</div>
								<div>
									<label className="label" htmlFor="category">Category</label>
									<select
										id="category"
										name="category"
										value={formData.category}
										onChange={handleFormChange}
										className="input"
									>
										<option value="academic">Academic</option>
										<option value="administrative">Administrative</option>
										<option value="hostel">Hostel</option>
										<option value="other">Other</option>
									</select>
								</div>
								<div>
									<label className="label" htmlFor="priority">Priority</label>
									<select
										id="priority"
										name="priority"
										value={formData.priority}
										onChange={handleFormChange}
										className="input"
									>
										<option value="low">Low</option>
										<option value="medium">Medium</option>
										<option value="high">High</option>
									</select>
								</div>
								<div>
									<label className="label" htmlFor="description">Description</label>
									<textarea
										id="description"
										name="description"
										rows={4}
										required
										value={formData.description}
										onChange={handleFormChange}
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
										{submitting ? 'Submitting...' : 'Submit'}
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

export default StudentGrievances;
