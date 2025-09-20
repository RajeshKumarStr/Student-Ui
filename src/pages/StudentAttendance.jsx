import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { ArrowLeftIcon, CalendarIcon } from '@heroicons/react/24/outline';

function StudentAttendance() {
	const [attendance, setAttendance] = useState([]);
	const [summary, setSummary] = useState({});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [filters, setFilters] = useState({
		startDate: '',
		endDate: '',
		subject: ''
	});
	const navigate = useNavigate();

	useEffect(() => {
		fetchAttendance();
		fetchSummary();
	}, []);

	const fetchAttendance = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/student/attendance', { params: filters });
			setAttendance(data);
		} catch (e) {
			setError(e?.response?.data?.message || e.message);
		} finally {
			setLoading(false);
		}
	};

	const fetchSummary = async () => {
		try {
			const { data } = await api.get('/student/attendance/summary', { params: filters });
			setSummary(data);
		} catch (e) {
			console.error('Error fetching summary:', e);
		}
	};

	const handleFilterChange = (e) => {
		setFilters({
			...filters,
			[e.target.name]: e.target.value
		});
	};

	const handleSearch = (e) => {
		e.preventDefault();
		fetchAttendance();
		fetchSummary();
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
								onClick={() => navigate('/student/dashboard')}
								className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
							>
								<ArrowLeftIcon className="h-6 w-6" />
							</button>
							<h1 className="text-2xl font-bold text-gray-900">Attendance Report</h1>
						</div>
					</div>
				</div>
			</header>

			{/* Summary Cards */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
				<div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
					<div className="bg-white overflow-hidden shadow rounded-lg">
						<div className="p-5">
							<div className="flex items-center">
								<div className="flex-shrink-0">
									<CalendarIcon className="h-6 w-6 text-gray-400" />
								</div>
								<div className="ml-5 w-0 flex-1">
									<dl>
										<dt className="text-sm font-medium text-gray-500 truncate">Total Classes</dt>
										<dd className="text-lg font-medium text-gray-900">{summary.total || 0}</dd>
									</dl>
								</div>
							</div>
						</div>
					</div>

					<div className="bg-white overflow-hidden shadow rounded-lg">
						<div className="p-5">
							<div className="flex items-center">
								<div className="flex-shrink-0">
									<div className="h-6 w-6 bg-green-500 rounded-full"></div>
								</div>
								<div className="ml-5 w-0 flex-1">
									<dl>
										<dt className="text-sm font-medium text-gray-500 truncate">Present</dt>
										<dd className="text-lg font-medium text-gray-900">{summary.present || 0}</dd>
									</dl>
								</div>
							</div>
						</div>
					</div>

					<div className="bg-white overflow-hidden shadow rounded-lg">
						<div className="p-5">
							<div className="flex items-center">
								<div className="flex-shrink-0">
									<div className="h-6 w-6 bg-red-500 rounded-full"></div>
								</div>
								<div className="ml-5 w-0 flex-1">
									<dl>
										<dt className="text-sm font-medium text-gray-500 truncate">Absent</dt>
										<dd className="text-lg font-medium text-gray-900">{summary.absent || 0}</dd>
									</dl>
								</div>
							</div>
						</div>
					</div>

					<div className="bg-white overflow-hidden shadow rounded-lg">
						<div className="p-5">
							<div className="flex items-center">
								<div className="flex-shrink-0">
									<div className="h-6 w-6 bg-emerald-500 rounded-full"></div>
								</div>
								<div className="ml-5 w-0 flex-1">
									<dl>
										<dt className="text-sm font-medium text-gray-500 truncate">Percentage</dt>
										<dd className="text-lg font-medium text-gray-900">{summary.percentage || 0}%</dd>
									</dl>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Filters */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="bg-white shadow rounded-lg p-6 mb-6">
					<form onSubmit={handleSearch} className="grid grid-cols-1 gap-4 sm:grid-cols-4">
						<div>
							<label className="label" htmlFor="startDate">Start Date</label>
							<input
								id="startDate"
								name="startDate"
								type="date"
								value={filters.startDate}
								onChange={handleFilterChange}
								className="input"
							/>
						</div>
						<div>
							<label className="label" htmlFor="endDate">End Date</label>
							<input
								id="endDate"
								name="endDate"
								type="date"
								value={filters.endDate}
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
							<button type="submit" className="btn-primary w-full">Search</button>
						</div>
					</form>
				</div>

				{/* Attendance Table */}
				<div className="bg-white shadow overflow-hidden sm:rounded-md">
					{loading ? (
						<div className="p-6 text-center">Loading...</div>
					) : error ? (
						<div className="p-6 text-center text-red-600">{error}</div>
					) : attendance.length === 0 ? (
						<div className="p-6 text-center text-gray-500">No attendance records found</div>
					) : (
						<ul className="divide-y divide-gray-200">
							{attendance.map((record) => (
								<li key={record._id} className="px-6 py-4">
									<div className="flex items-center justify-between">
										<div className="flex-1 min-w-0">
											<div className="flex items-center justify-between">
												<p className="text-sm font-medium text-gray-900 truncate">
													{record.subject}
												</p>
												<p className="text-sm text-gray-500">
													{new Date(record.date).toLocaleDateString()}
												</p>
											</div>
											<div className="mt-1 flex items-center">
												<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
													{record.status}
												</span>
												{record.remarks && (
													<p className="ml-2 text-sm text-gray-500">{record.remarks}</p>
												)}
											</div>
										</div>
									</div>
								</li>
							))}
						</ul>
					)}
				</div>
			</main>
		</div>
	);
}

export default StudentAttendance;
