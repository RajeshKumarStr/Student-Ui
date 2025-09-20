import React from 'react';
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';

function StudentTable({ students, loading, error, onEdit, onDelete }) {
	return (
		<div className="mt-6 overflow-hidden rounded-lg border bg-white">
			<div className="overflow-x-auto">
				<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Enroll No.</th>
									<th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
									<th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Email</th>
									<th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Course</th>
									<th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Year</th>
									<th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Phone</th>
									<th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
									<th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
								</tr>
							</thead>
					<tbody className="divide-y divide-gray-200">
						{loading ? (
							<tr>
								<td className="px-4 py-5" colSpan={8}>Loading...</td>
							</tr>
						) : error ? (
							<tr>
								<td className="px-4 py-5 text-red-600" colSpan={8}>{error}</td>
							</tr>
						) : students.length === 0 ? (
							<tr>
								<td className="px-4 py-5" colSpan={8}>No students found</td>
							</tr>
						) : (
							students.map((s) => (
								<tr key={s._id} className="hover:bg-gray-50">
									<td className="px-4 py-4 text-sm font-medium text-gray-900">{s.enrollmentNumber}</td>
									<td className="px-4 py-4 text-sm font-medium text-gray-900">{s.name}</td>
									<td className="px-4 py-4 text-sm text-gray-600">{s.email}</td>
									<td className="px-4 py-4 text-sm text-gray-600">{s.course}</td>
									<td className="px-4 py-4 text-sm text-gray-600">{s.year}</td>
									<td className="px-4 py-4 text-sm text-gray-600">{s.phone || '-'}</td>
									<td className="px-4 py-4 text-sm">
										<span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${s.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>
											{s.status}
										</span>
									</td>
									<td className="px-4 py-4">
										<div className="flex justify-end gap-2">
											<button onClick={() => onEdit(s)} className="inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-gray-700 shadow-sm hover:bg-gray-50">
												<PencilSquareIcon className="h-5 w-5" />
											</button>
											<button onClick={() => onDelete(s._id)} className="inline-flex items-center rounded-md border border-red-200 bg-white px-3 py-1.5 text-red-600 shadow-sm hover:bg-red-50">
												<TrashIcon className="h-5 w-5" />
											</button>
										</div>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}

export default StudentTable;
