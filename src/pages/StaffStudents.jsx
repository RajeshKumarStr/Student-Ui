import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { PlusIcon, PencilSquareIcon, TrashIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import StudentForm from '../components/StudentForm.jsx';
import StudentTable from '../components/StudentTable.jsx';

function StaffStudents() {
	const [students, setStudents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [query, setQuery] = useState('');
	const [sortBy, setSortBy] = useState('createdAt');
	const [order, setOrder] = useState('desc');
	const [modalOpen, setModalOpen] = useState(false);
	const [editing, setEditing] = useState(null);
	const [submitting, setSubmitting] = useState(false);
	const navigate = useNavigate();

	const fetchStudents = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/staff/students', { params: { q: query, sortBy, order } });
			setStudents(data);
		} catch (e) {
			setError(e?.response?.data?.message || e.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchStudents();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [sortBy, order]);

	const filtered = useMemo(() => students, [students]);

	async function handleCreate(values) {
		setSubmitting(true);
		try {
			await api.post('/staff/students', values);
			setModalOpen(false);
			await fetchStudents();
		} catch (e) {
			alert(e?.response?.data?.message || e.message);
		} finally {
			setSubmitting(false);
		}
	}

	async function handleUpdate(values) {
		if (!editing) return;
		setSubmitting(true);
		try {
			await api.put(`/staff/students/${editing._id}`, values);
			setModalOpen(false);
			setEditing(null);
			await fetchStudents();
		} catch (e) {
			alert(e?.response?.data?.message || e.message);
		} finally {
			setSubmitting(false);
		}
	}

	async function handleDelete(id) {
		if (!confirm('Disable this student?')) return;
		try {
			await api.delete(`/staff/students/${id}`);
			await fetchStudents();
		} catch (e) {
			alert(e?.response?.data?.message || e.message);
		}
	}

	function openCreate() {
		setEditing(null);
		setModalOpen(true);
	}

	function openEdit(s) {
		setEditing(s);
		setModalOpen(true);
	}

	async function handleSearch(e) {
		e.preventDefault();
		await fetchStudents();
	}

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
							<h1 className="text-2xl font-bold text-gray-900">Student Management</h1>
						</div>
						<button onClick={openCreate} className="btn-primary">
							<PlusIcon className="h-5 w-5" />
							Add Student
						</button>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
				<div className="px-4 py-6 sm:px-0">
					{/* Search and Filters */}
					<form onSubmit={handleSearch} className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
						<div className="sm:flex-1">
							<label className="label" htmlFor="q">Search</label>
							<input id="q" className="input" placeholder="Search by name, email, course..." value={query} onChange={(e) => setQuery(e.target.value)} />
						</div>
						<div>
							<label className="label" htmlFor="sortBy">Sort by</label>
							<select id="sortBy" className="input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
								<option value="createdAt">Created</option>
								<option value="name">Name</option>
								<option value="email">Email</option>
								<option value="course">Course</option>
								<option value="year">Year</option>
							</select>
						</div>
						<div>
							<label className="label" htmlFor="order">Order</label>
							<select id="order" className="input" value={order} onChange={(e) => setOrder(e.target.value)}>
								<option value="desc">Desc</option>
								<option value="asc">Asc</option>
							</select>
						</div>
						<div className="flex gap-2">
							<button type="submit" className="btn-primary">Search</button>
						</div>
					</form>

					{/* Students Table */}
					<StudentTable
						students={filtered}
						loading={loading}
						error={error}
						onEdit={openEdit}
						onDelete={handleDelete}
					/>
				</div>
			</main>

			{/* Student Form Modal */}
			<StudentForm
				open={modalOpen}
				onClose={() => { setModalOpen(false); setEditing(null); }}
				onSubmit={editing ? handleUpdate : handleCreate}
				submitting={submitting}
				defaultValues={editing}
			/>
		</div>
	);
}

export default StaffStudents;
