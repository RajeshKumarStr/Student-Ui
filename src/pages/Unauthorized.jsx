import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

function Unauthorized() {
	const navigate = useNavigate();

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50">
			<div className="max-w-md w-full text-center">
				<ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-500" />
				<h1 className="mt-4 text-3xl font-bold text-gray-900">Access Denied</h1>
				<p className="mt-2 text-gray-600">You don't have permission to access this page.</p>
				<button
					onClick={() => navigate(-1)}
					className="mt-4 btn-primary"
				>
					Go Back
				</button>
			</div>
		</div>
	);
}

export default Unauthorized;
