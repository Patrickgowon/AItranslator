import React, { useState } from 'react';
import { FiUser, FiLock, FiEye, FiEyeOff, FiPhone, FiMail, FiArrowRight } from 'react-icons/fi';
import Header from '../component/header';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [loginMethod, setLoginMethod] = useState('phone');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const correctPassword = "12345678";
  const correctPhone = "08061533994";

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      const formattedValue = value.replace(/\D/g, '').slice(0, 11);
      setFormData({ ...formData, [name]: formattedValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedPhone = formData.phone.replace(/\s/g, '');

    if (formData.password === correctPassword && cleanedPhone === correctPhone) {
      navigate('/dashboard');
    } else {
      setError('❌ Wrong phone or password. Try again.');
    }
  };

  return (
    <div className="dark:bg-gray-900 dark:text-white mt-10 min-h-screen bg-gray-50 flex justify-center py-12 px-4">
      <Header />
      <div className="max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 dark:bg-gray-800 dark:text-white bg-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3">
            ₦
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="text-gray-600">Sign in to your SaveAMilli account</p>
        </div>

        <div className="bg-white dark:bg-gray-800 dark:text-white py-6 px-6 rounded-xl shadow-sm">
          <div className="flex border-b border-gray-200 mb-6">
            <button
              onClick={() => setLoginMethod('phone')}
              className= { `${loginMethod === 'phone' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-2 font-medium`}
            >
              <div className="flex items-center justify-center gap-2">
                <FiPhone />
                <span>Phone</span>
              </div>
            </button>
            <button
              onClick={() => setLoginMethod('email')}
              className={ `${loginMethod === 'email' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-2 font-medium`}
            >
              <div className="flex items-center justify-center gap-2">
                <FiMail />
                <span>Email</span>
              </div>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {loginMethod === 'phone' ? (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500">+234</span>
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    maxLength={11}
                    className="dark:bg-gray-900 dark:text-white pl-14 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Phone Number"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMail className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="dark:bg-gray-900 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="joseph@example.com"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiLock className="text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  className="dark:bg-gray-900 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className=" absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? <FiEyeOff className="text-gray-400" /> : <FiEye className="text-gray-400" />}
                </button>
              </div>
            </div>

            {error && <p className="text-red-600 text-sm text-center">{error}</p>}

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="dark:bg-gray-900 dark:text-white h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a href="/forgot-password" className="font-medium text-green-600 hover:text-green-500">
                  Forgot password?
                </a>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 dark:bg-gray-900 dark:text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Sign In <FiArrowRight className="ml-2" />
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <a href="/signup" className="font-medium text-green-600 hover:text-green-500">
              Create one
            </a>
          </p>
        </div>

        <div className="mt-8 text-center text-xs text-gray-500">
          <p>Your financial data is protected with bank-level security</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;