import React from 'react';
import { AcademicCapIcon, PlusIcon } from '@heroicons/react/24/outline';

function Navbar({ onAdd }) {
	return (
		<header className="border-b bg-white">
			<div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
				<div className="flex items-center gap-2">
					<AcademicCapIcon className="h-7 w-7 text-emerald-600" />
					<h1 className="text-xl font-semibold">Student App</h1>
				</div>
				<div className="flex items-center gap-2">
					<button onClick={onAdd} className="btn-primary">
						<PlusIcon className="h-5 w-5" />
						<span className="hidden sm:inline">Add Student</span>
						<span className="sm:hidden">Add</span>
					</button>
				</div>
			</div>
		</header>
	);
}

export default Navbar;
