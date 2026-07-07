'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import { useRouter } from 'next/navigation';
import { login as loginApi } from '../../services/auth.service';
import { useAuth } from '../../store/AuthContext';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await loginApi(formData);
      console.log("LOGIN RESPONSE:", response);
      if (response.success) {
        login(response.data);
        router.push('/dashboard');
      } else {
        setError(response.message || 'Login failed. Please check your credentials.');
      }
    } catch (err: any) {
      const serverMessage = err.response?.data?.message || err.message;
      const networkMessage = err.code === 'ERR_NETWORK'
        ? 'Network error. Make sure the backend is running and reachable at the configured API URL.'
        : serverMessage;
      setError(networkMessage || 'An error occurred during login. Please try again.');
      console.error("Login Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100">
          <div>
            <h2 className="text-center text-4xl font-black text-gray-900 tracking-tight">
              Welcome Back
            </h2>
            <p className="mt-4 text-center text-sm text-gray-500 font-medium">
              New to ElderCare?{' '}
              <Link href="/register" className="font-bold text-blue-600 hover:underline">
                Create an account
              </Link>
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-xs font-bold border border-red-100">
                {error}
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-black text-gray-400 tracking-widest mb-2 ml-1">
                  Email address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="appearance-none rounded-2xl relative block w-full px-5 py-4 bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-sm font-bold"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-black text-gray-400 tracking-widest mb-2 ml-1">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  required
                  className="appearance-none rounded-2xl relative block w-full px-5 py-4 bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-sm font-bold"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-md"
                />
                <label htmlFor="remember-me" className="ml-3 block text-xs font-bold text-gray-500">
                  Remember me
                </label>
              </div>

              <div className="text-xs">
                <a href="#" className="font-bold text-blue-600 hover:underline">
                  Forgot password?
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-black rounded-2xl text-white shadow-lg shadow-blue-200 transition-all ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'}`}
              >
                {loading ? 'Verifying...' : 'Sign In'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
