import axios from 'axios';

const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000/api',
	headers: { 'Content-Type': 'application/json' },
});

// Request interceptor to log outgoing requests
api.interceptors.request.use(
	(config) => {
		console.log('🚀 API Request:', {
			method: config.method?.toUpperCase(),
			url: config.url,
			headers: config.headers,
			data: config.data
		});
		return config;
	},
	(error) => {
		console.error('❌ Request Error:', error);
		return Promise.reject(error);
	}
);

// Response interceptor to log responses
api.interceptors.response.use(
	(response) => {
		console.log('✅ API Response:', {
			status: response.status,
			url: response.config.url,
			data: response.data
		});
		return response;
	},
	(error) => {
		console.error('❌ API Error:', {
			status: error.response?.status,
			url: error.config?.url,
			message: error.message,
			response: error.response?.data
		});
		return Promise.reject(error);
	}
);

export default api;
