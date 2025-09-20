import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { ArrowLeftIcon, ChartBarIcon } from '@heroicons/react/24/outline';

function StudentMarks() {
	const [marks, setMarks] = useState([]);
	const [summary, setSummary] = useState({});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [filters, setFilters] = useState({
		subject: '',
		academicYear: '',
		semester: ''
	});
	const navigate = useNavigate();

	useEffect(() => {
		fetchMarks();
		fetchSummary();
	}, []);

	const fetchMarks = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/student/marks', { params: filters });
			setMarks(data);
		} catch (e) {
			setError(e?.response?.data?.message || e.message);
		} finally {
			setLoading(false);
		}
	};

	const fetchSummary = async () => {
		try {
			const { data } = await api.get('/student/marks/summary', { params: filters });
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
		fetchMarks();
		fetchSummary();
	};

	const getGradeColor = (grade) => {
		if (!grade) return 'bg-gray-100 text-gray-800';
		const gradeValue = grade.charAt(0);
		switch (gradeValue) {
			case 'A': return 'bg-green-100 text-green-800';
			case 'B': return 'bg-blue-100 text-blue-800';
			case 'C': return 'bg-yellow-100 text-yellow-800';
			case 'D': return 'bg-orange-100 text-orange-800';
			case 'F': return 'bg-red-100 text-red-800';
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
							<h1 className="text-2xl font-bold text-gray-900">Marks & Results</h1>
						</div>
					</div>
				</div>
			</header>

			{/* Summary Cards */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
				<div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
					<div className="bg-white overflow-hidden shadow rounded-lg">
						<div className="p-5">
							<div className="flex items-center">
								<div className="flex-shrink-0">
									<ChartBarIcon className="h-6 w-6 text-gray-400" />
								</div>
								<div className="ml-5 w-0 flex-1">
									<dl>
										<dt className="text-sm font-medium text-gray-500 truncate">Total Subjects</dt>
										<dd className="text-lg font-medium text-gray-900">{summary.totalSubjects || 0}</dd>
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
										<dt className="text-sm font-medium text-gray-500 truncate">Average</dt>
										<dd className="text-lg font-medium text-gray-900">{summary.average || 0}%</dd>
									</dl>
								</div>
							</div>
						</div>
					</div>

					<div className="bg-white overflow-hidden shadow rounded-lg">
						<div className="p-5">
							<div className="flex items-center">
								<div className="flex-shrink-0">
									<div className="h-6 w-6 bg-blue-500 rounded-full"></div>
								</div>
								<div className="ml-5 w-0 flex-1">
									<dl>
										<dt className="text-sm font-medium text-gray-500 truncate">Total Marks</dt>
										<dd className="text-lg font-medium text-gray-900">
											{summary.totalMarks || 0} / {summary.totalPossible || 0}
										</dd>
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
						<div>
							<label className="label" htmlFor="academicYear">Academic Year</label>
							<input
								id="academicYear"
								name="academicYear"
								type="text"
								value={filters.academicYear}
								onChange={handleFilterChange}
								placeholder="e.g., 2023-24"
								className="input"
							/>
						</div>
						<div>
							<label className="label" htmlFor="semester">Semester</label>
							<input
								id="semester"
								name="semester"
								type="text"
								value={filters.semester}
								onChange={handleFilterChange}
								placeholder="e.g., 1, 2, 3, 4"
								className="input"
							/>
						</div>
						<div className="flex items-end">
							<button type="submit" className="btn-primary w-full">Search</button>
						</div>
					</form>
				</div>

				{/* Marks Table */}
				<div className="bg-white shadow overflow-hidden sm:rounded-md">
					{loading ? (
						<div className="p-6 text-center">Loading...</div>
					) : error ? (
						<div className="p-6 text-center text-red-600">{error}</div>
					) : marks.length === 0 ? (
						<div className="p-6 text-center text-gray-500">No marks records found</div>
					) : (
						<div className="overflow-x-auto">
							<table className="min-w-full divide-y divide-gray-200">
								<thead className="bg-gray-50">
									<tr>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Exam Type</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marks</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Academic Year</th>
										<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semester</th>
									</tr>
								</thead>
								<tbody className="bg-white divide-y divide-gray-200">
									{marks.map((mark) => (
										<tr key={mark._id}>
											<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
												{mark.subject}
											</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
												{mark.examType}
											</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
												{mark.marksObtained} / {mark.totalMarks}
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												{mark.grade && (
													<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getGradeColor(mark.grade)}`}>
														{mark.grade}
													</span>
												)}
											</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
												{mark.academicYear}
											</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
												{mark.semester}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</div>
			</main>
		</div>
	);
}

export default StudentMarks;
