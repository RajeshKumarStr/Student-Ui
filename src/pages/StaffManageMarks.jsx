import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { ArrowLeftIcon, PlusIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';

function StaffManageMarks() {
	const [students, setStudents] = useState([]);
	const [marks, setMarks] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [showForm, setShowForm] = useState(false);
	const [editing, setEditing] = useState(null);
	const [formData, setFormData] = useState({
		studentId: '',
		subject: '',
		examType: '',
		marksObtained: '',
		totalMarks: '',
		grade: '',
		remarks: '',
		academicYear: '',
		semester: ''
	});
	const [submitting, setSubmitting] = useState(false);
	const [filters, setFilters] = useState({
		studentId: '',
		subject: '',
		academicYear: '',
		semester: ''
	});
	const navigate = useNavigate();

	useEffect(() => {
		fetchStudents();
		fetchMarks();
	}, []);

	const fetchStudents = async () => {
		try {
			const { data } = await api.get('/staff/students');
			setStudents(data);
		} catch (e) {
			console.error('Error fetching students:', e);
		}
	};

	const fetchMarks = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/staff/marks', { params: filters });
			setMarks(data);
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
			const submitData = {
				...formData,
				marksObtained: Number(formData.marksObtained),
				totalMarks: Number(formData.totalMarks)
			};

			if (editing) {
				await api.put(`/staff/marks/${editing._id}`, submitData);
			} else {
				await api.post('/staff/marks', submitData);
			}

			setShowForm(false);
			setEditing(null);
			setFormData({
				studentId: '',
				subject: '',
				examType: '',
				marksObtained: '',
				totalMarks: '',
				grade: '',
				remarks: '',
				academicYear: '',
				semester: ''
			});
			await fetchMarks();
		} catch (e) {
			alert(e?.response?.data?.message || e.message);
		} finally {
			setSubmitting(false);
		}
	};

	const handleEdit = (mark) => {
		setEditing(mark);
		setFormData({
			studentId: mark.student._id,
			subject: mark.subject,
			examType: mark.examType,
			marksObtained: mark.marksObtained,
			totalMarks: mark.totalMarks,
			grade: mark.grade || '',
			remarks: mark.remarks || '',
			academicYear: mark.academicYear,
			semester: mark.semester
		});
		setShowForm(true);
	};

	const handleDelete = async (id) => {
		if (!confirm('Delete this marks record?')) return;
		try {
			await api.delete(`/staff/marks/${id}`);
			await fetchMarks();
		} catch (e) {
			alert(e?.response?.data?.message || e.message);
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
		fetchMarks();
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
								onClick={() => navigate('/staff/dashboard')}
								className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
							>
								<ArrowLeftIcon className="h-6 w-6" />
							</button>
							<h1 className="text-2xl font-bold text-gray-900">Manage Marks</h1>
						</div>
						<button
							onClick={() => {
								setEditing(null);
								setShowForm(true);
							}}
							className="btn-primary"
						>
							<PlusIcon className="h-5 w-5" />
							Add Marks
						</button>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
				<div className="px-4 py-6 sm:px-0">
					{/* Filters */}
					<div className="bg-white shadow rounded-lg p-6 mb-6">
						<form onSubmit={handleFilterSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-5">
							<div>
								<label className="label" htmlFor="studentId">Student</label>
								<select
									id="studentId"
									name="studentId"
									value={filters.studentId}
									onChange={handleFilterChange}
									className="input"
								>
									<option value="">All Students</option>
									{students.map((student) => (
										<option key={student._id} value={student._id}>
											{student.name} ({student.enrollmentNumber})
										</option>
									))}
								</select>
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
								<button type="submit" className="btn-primary w-full">Filter</button>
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
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Exam Type</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marks</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Academic Year</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semester</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
										</tr>
									</thead>
									<tbody className="bg-white divide-y divide-gray-200">
										{marks.map((mark) => (
											<tr key={mark._id}>
												<td className="px-6 py-4 whitespace-nowrap">
													<div>
														<div className="text-sm font-medium text-gray-900">{mark.student.name}</div>
														<div className="text-sm text-gray-500">{mark.student.enrollmentNumber}</div>
													</div>
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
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
												<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
													<div className="flex space-x-2">
														<button
															onClick={() => handleEdit(mark)}
															className="text-indigo-600 hover:text-indigo-900"
														>
															<PencilSquareIcon className="h-4 w-4" />
														</button>
														<button
															onClick={() => handleDelete(mark._id)}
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
						)}
					</div>
				</div>
			</main>

			{/* Marks Form Modal */}
			{showForm && (
				<div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
					<div className="relative top-10 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
						<div className="mt-3">
							<div className="flex items-center justify-between mb-4">
								<h3 className="text-lg font-medium text-gray-900">
									{editing ? 'Edit Marks' : 'Add Marks'}
								</h3>
								<button
									onClick={() => {
										setShowForm(false);
										setEditing(null);
									}}
									className="text-gray-400 hover:text-gray-600"
								>
									×
								</button>
							</div>
							<form onSubmit={handleSubmit} className="space-y-4">
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
											className="input"
										/>
									</div>
									<div>
										<label className="label" htmlFor="examType">Exam Type *</label>
										<select
											id="examType"
											name="examType"
											required
											value={formData.examType}
											onChange={handleFormChange}
											className="input"
										>
											<option value="">Select Type</option>
											<option value="midterm">Midterm</option>
											<option value="final">Final</option>
											<option value="assignment">Assignment</option>
											<option value="quiz">Quiz</option>
											<option value="project">Project</option>
											<option value="practical">Practical</option>
										</select>
									</div>
									<div>
										<label className="label" htmlFor="marksObtained">Marks Obtained *</label>
										<input
											id="marksObtained"
											name="marksObtained"
											type="number"
											min="0"
											max="100"
											required
											value={formData.marksObtained}
											onChange={handleFormChange}
											className="input"
										/>
									</div>
									<div>
										<label className="label" htmlFor="totalMarks">Total Marks *</label>
										<input
											id="totalMarks"
											name="totalMarks"
											type="number"
											min="1"
											required
											value={formData.totalMarks}
											onChange={handleFormChange}
											className="input"
										/>
									</div>
									<div>
										<label className="label" htmlFor="grade">Grade</label>
										<select
											id="grade"
											name="grade"
											value={formData.grade}
											onChange={handleFormChange}
											className="input"
										>
											<option value="">Select Grade</option>
											<option value="A+">A+</option>
											<option value="A">A</option>
											<option value="B+">B+</option>
											<option value="B">B</option>
											<option value="C+">C+</option>
											<option value="C">C</option>
											<option value="D">D</option>
											<option value="F">F</option>
										</select>
									</div>
									<div>
										<label className="label" htmlFor="academicYear">Academic Year *</label>
										<input
											id="academicYear"
											name="academicYear"
											type="text"
											required
											value={formData.academicYear}
											onChange={handleFormChange}
											placeholder="e.g., 2023-24"
											className="input"
										/>
									</div>
									<div>
										<label className="label" htmlFor="semester">Semester *</label>
										<input
											id="semester"
											name="semester"
											type="text"
											required
											value={formData.semester}
											onChange={handleFormChange}
											placeholder="e.g., 1, 2, 3, 4"
											className="input"
										/>
									</div>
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
										onClick={() => {
											setShowForm(false);
											setEditing(null);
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
										{submitting ? 'Saving...' : editing ? 'Update' : 'Add'}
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

export default StaffManageMarks;
