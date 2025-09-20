import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { AcademicCapIcon } from '@heroicons/react/24/outline';

function LoginForm() {
	const [formData, setFormData] = useState({
		username: '',
		password: '',
		role: 'student'
	});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const { login } = useAuth();
	const navigate = useNavigate();

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
		setError('');
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');

		const result = await login(formData.username, formData.password, formData.role);
		
		if (result.success) {
			if (formData.role === 'staff') {
				navigate('/staff/dashboard');
			} else if (formData.role === 'superadmin') {
				navigate('/superadmin/dashboard');
			} else {
				navigate('/student/dashboard');
			}
		} else {
			setError(result.message);
		}
		
		setLoading(false);
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-md w-full space-y-8">
				<div>
					<div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-emerald-100">
						<AcademicCapIcon className="h-6 w-6 text-emerald-600" />
					</div>
					<h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
						Sign in to your account
					</h2>
					<p className="mt-2 text-center text-sm text-gray-600">
						Student: Use enrollment number as username and DOB as password
					</p>
					<p className="text-center text-sm text-gray-600">
						Staff: Use staff ID as username and DOB as password
					</p>
				</div>
				<form className="mt-8 space-y-6" onSubmit={handleSubmit}>
					{error && (
						<div className="rounded-md bg-red-50 p-4">
							<div className="text-sm text-red-700">{error}</div>
						</div>
					)}
					
					<div className="space-y-4">
						<div>
							<label htmlFor="role" className="block text-sm font-medium text-gray-700">
								Login as
							</label>
							<select
								id="role"
								name="role"
								value={formData.role}
								onChange={handleChange}
								className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
							>
								<option value="student">Student</option>
								<option value="staff">Staff</option>
								<option value="superadmin">Super Admin</option>
							</select>
						</div>

						<div>
							<label htmlFor="username" className="block text-sm font-medium text-gray-700">
								{formData.role === 'student' ? 'Enrollment Number' : formData.role === 'staff' ? 'Staff ID' : 'Username'}
							</label>
							<input
								id="username"
								name="username"
								type="text"
								required
								value={formData.username}
								onChange={handleChange}
								className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 focus:z-10 sm:text-sm"
								placeholder={formData.role === 'student' ? 'Enter enrollment number' : formData.role === 'staff' ? 'Enter staff ID' : 'Enter username'}
							/>
						</div>

						<div>
							<label htmlFor="password" className="block text-sm font-medium text-gray-700">
								{formData.role === 'superadmin' ? 'Password' : 'Date of Birth'}
							</label>
							<input
								id="password"
								name="password"
								type={formData.role === 'superadmin' ? 'password' : 'date'}
								required
								value={formData.password}
								onChange={handleChange}
								className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 focus:z-10 sm:text-sm"
							/>
						</div>
					</div>

					<div>
						<button
							type="submit"
							disabled={loading}
							className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{loading ? 'Signing in...' : 'Sign in'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}

export default LoginForm;
