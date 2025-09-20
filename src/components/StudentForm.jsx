import React, { useEffect, useState } from 'react';
import { Dialog } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const initialForm = {
	enrollmentNumber: '',
	name: '',
	email: '',
	dateOfBirth: '',
	course: '',
	year: 1,
	phone: '',
	address: '',
	parentName: '',
	parentPhone: '',
	status: 'active',
};

function StudentForm({ open, onClose, onSubmit, submitting, defaultValues }) {
	const [form, setForm] = useState(defaultValues || initialForm);
	useEffect(() => {
		setForm(defaultValues || initialForm);
	}, [defaultValues, open]);

	function handleChange(e) {
		const { name, value } = e.target;
		setForm((f) => ({ ...f, [name]: name === 'year' ? Number(value) : value }));
	}

	function handleSubmit(e) {
		e.preventDefault();
		onSubmit(form);
	}

	return (
		<Dialog open={open} onClose={onClose} className="relative z-50">
			<div className="fixed inset-0 bg-black/30" aria-hidden="true" />
			<div className="fixed inset-0 flex items-center justify-center p-4">
				<Dialog.Panel className="mx-auto w-full max-w-xl rounded-xl bg-white p-6 shadow-xl">
					<div className="flex items-center justify-between">
						<Dialog.Title className="text-lg font-semibold">{defaultValues ? 'Edit Student' : 'Add Student'}</Dialog.Title>
						<button onClick={onClose} className="rounded p-1 hover:bg-gray-100">
							<XMarkIcon className="h-6 w-6" />
						</button>
					</div>
					<form onSubmit={handleSubmit} className="mt-4 space-y-4">
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<div>
								<label className="label" htmlFor="enrollmentNumber">Enrollment Number *</label>
								<input id="enrollmentNumber" name="enrollmentNumber" className="input" value={form.enrollmentNumber} onChange={handleChange} required />
							</div>
							<div>
								<label className="label" htmlFor="name">Full Name *</label>
								<input id="name" name="name" className="input" value={form.name} onChange={handleChange} required />
							</div>
							<div>
								<label className="label" htmlFor="email">Email *</label>
								<input id="email" type="email" name="email" className="input" value={form.email} onChange={handleChange} required />
							</div>
							<div>
								<label className="label" htmlFor="dateOfBirth">Date of Birth *</label>
								<input id="dateOfBirth" type="date" name="dateOfBirth" className="input" value={form.dateOfBirth} onChange={handleChange} required />
							</div>
							<div>
								<label className="label" htmlFor="course">Course *</label>
								<input id="course" name="course" className="input" value={form.course} onChange={handleChange} required />
							</div>
							<div>
								<label className="label" htmlFor="year">Year *</label>
								<select id="year" name="year" className="input" value={form.year} onChange={handleChange}>
									{[1,2,3,4,5].map((y) => <option key={y} value={y}>{y}</option>)}
								</select>
							</div>
							<div>
								<label className="label" htmlFor="phone">Phone</label>
								<input id="phone" type="tel" name="phone" className="input" value={form.phone} onChange={handleChange} />
							</div>
							<div>
								<label className="label" htmlFor="parentName">Parent/Guardian Name</label>
								<input id="parentName" name="parentName" className="input" value={form.parentName} onChange={handleChange} />
							</div>
							<div>
								<label className="label" htmlFor="parentPhone">Parent/Guardian Phone</label>
								<input id="parentPhone" type="tel" name="parentPhone" className="input" value={form.parentPhone} onChange={handleChange} />
							</div>
							<div>
								<label className="label" htmlFor="status">Status</label>
								<select id="status" name="status" className="input" value={form.status} onChange={handleChange}>
									<option value="active">Active</option>
									<option value="inactive">Inactive</option>
								</select>
							</div>
						</div>
						<div>
							<label className="label" htmlFor="address">Address</label>
							<textarea id="address" name="address" rows={3} className="input" value={form.address} onChange={handleChange} />
						</div>
						<div className="flex justify-end gap-2 pt-2">
							<button type="button" onClick={onClose} className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm hover:bg-gray-50">Cancel</button>
							<button disabled={submitting} type="submit" className="btn-primary">{submitting ? 'Saving...' : 'Save'}</button>
						</div>
					</form>
				</Dialog.Panel>
			</div>
		</Dialog>
	);
}

export default StudentForm;
