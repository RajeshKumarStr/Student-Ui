import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api.js';
import Navbar from '../components/Navbar.jsx';
import StudentForm from '../components/StudentForm.jsx';
import StudentTable from '../components/StudentTable.jsx';

function Students() {
	const [students, setStudents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [query, setQuery] = useState('');
	const [sortBy, setSortBy] = useState('createdAt');
	const [order, setOrder] = useState('desc');
	const [modalOpen, setModalOpen] = useState(false);
	const [editing, setEditing] = useState(null);
	const [submitting, setSubmitting] = useState(false);

	const fetchStudents = async () => {
		setLoading(true);
		setError('');
		try {
			const { data } = await api.get('/students', { params: { q: query, sortBy, order } });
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
			await api.post('/students', values);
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
			await api.put(`/students/${editing._id}`, values);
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
		if (!confirm('Delete this student?')) return;
		try {
			await api.delete(`/students/${id}`);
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
		<div className="min-h-screen">
			<Navbar onAdd={openCreate} />

			<main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
				<form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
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

				<StudentTable
					students={filtered}
					loading={loading}
					error={error}
					onEdit={openEdit}
					onDelete={handleDelete}
				/>
			</main>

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

export default Students;
