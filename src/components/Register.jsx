import React, { useState } from 'react';

const Register = ({ onRegister, onBackToLogin }) => {
    const [formData, setFormData] = useState({
        username: '',
        displayName: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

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

        try {
            // Basic validation
            if (!formData.username || !formData.displayName || !formData.password || !formData.confirmPassword) {
                setError('Please fill in all fields');
                return;
            }

            if (formData.password !== formData.confirmPassword) {
                setError('Passwords do not match');
                return;
            }

            if (formData.password.length < 5) {
                setError('Password must be at least 5 characters long');
                return;
            }

            // Call API to register user
            const response = await fetch('http://localhost:8080/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: formData.username,
                    password: formData.password,
                    displayName: formData.displayName
                })
            });

            const userData = await response.json();

            if (!response.ok) {
                throw new Error(userData.error || 'Registration failed');
            }

            // Check if registration was successful
            if (userData.status === 'ok') {
                // Call the register function with success
                onRegister({
                    username: formData.username,
                    displayName: formData.displayName,
                    message: userData.message
                });
            } else {
                throw new Error(userData.error || 'Registration failed');
            }

        } catch (error) {
            setError(error.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#05549e] w-full h-screen flex items-center justify-center">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-xl flex flex-col gap-4 w-96">
                <h1 className="text-2xl font-bold text-center text-[#05549e]">Create Account</h1>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                        {error}
                    </div>
                )}

                <label htmlFor="username">Username</label>
                <input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#05549e]"
                />

                <label htmlFor="displayName">Display Name</label>
                <input
                    id="displayName"
                    name="displayName"
                    type="text"
                    placeholder="Enter your display name"
                    value={formData.displayName}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#05549e]"
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#05549e]"
                />

                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#05549e]"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#05549e] text-white py-2 rounded-lg mt-4 hover:bg-[#064b8a] disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                    {loading ? 'Creating Account...' : 'Create Account'}
                </button>

                {/* Divider */}
                <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">Or continue with</span>
                    </div>
                </div>

                {/* Social Login Buttons */}
                <div className="flex gap-4">
                    {/* Google Button */}
                    <button type="button" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                        <img
                            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                            alt="Google"
                            className="w-5 h-5"
                        />
                        <span className="text-sm font-medium text-gray-700">Google</span>
                    </button>

                    {/* Facebook Button */}
                    <button type="button" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
                            alt="Facebook"
                            className="w-5 h-5"
                        />
                        <span className="text-sm font-medium text-gray-700">Facebook</span>
                    </button>
                </div>

                {/* Back to Login */}
                <div className="text-center mt-4">
                    <span className="text-gray-600">Already have an account? </span>
                    <button
                        type="button"
                        onClick={onBackToLogin}
                        className="text-[#05549e] hover:underline font-medium"
                    >
                        Sign In
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Register;