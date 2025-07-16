import React, { useState } from 'react';
import { FiLock, FiEye, FiEyeOff, FiCheck, FiAlertTriangle } from 'react-icons/fi';

const ChangePasswordPage = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  // Password strength calculator
  const calculateStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    return strength;
  };

  const passwordStrength = calculateStrength(newPassword);
  const passwordMatch = newPassword === confirmPassword && confirmPassword.length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!currentPassword) newErrors.currentPassword = 'Current password is required';
    if (!newPassword) newErrors.newPassword = 'New password is required';
    if (newPassword.length < 8) newErrors.newPassword = 'Password must be at least 8 characters';
    if (!confirmPassword) newErrors.confirmPassword = 'Please confirm your new password';
    if (newPassword !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setErrors({});
    }, 1500);
  };

  return (
    <div className='bg-black/10 dark:bg-gray-900 dark:text-white'>
        <div className="  max-w-md mx-auto p-4 dark:bg-gray-900 dark:text-white">
      {/* Header */}
      <div className="text-center mb-6 ">
        <h1 className="text-2xl font-bold text-green-600 mb-2">Change Password</h1>
        <p className="text-gray-600">Secure your account with a new password</p>
      </div>

      {/* Security Alert */}
      <div className="bg-yellow-50 dark:bg-gray-900 dark:text-white border border-yellow-200 text-yellow-700 p-4 rounded-lg mb-6 flex items-start">
        <FiAlertTriangle className="text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
        <div>
          <h3 className="font-bold mb-1">Security Tip</h3>
          <p className="text-sm">Don't reuse passwords from other sites. Use a unique combination of letters, numbers, and symbols.</p>
        </div>
      </div>

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 dark:bg-gray-900 dark:text-white border border-green-200 text-green-700 p-4 rounded-lg mb-6 flex items-start">
          <FiCheck className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-bold">Password Changed!</h3>
            <p className="text-sm">Your password has been updated successfully.</p>
          </div>
        </div>
      )}

      {/* Password Form */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 dark:text-white p-5 rounded-xl shadow-sm">
        {/* Current Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiLock className="text-gray-400" />
            </div>
            <input
              type={showCurrentPassword ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={ `${errors.currentPassword ? 'border-red-300' : 'border-gray-300'} pl-10 w-full p-3 border  rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-900 dark:text-white`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              className=" absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showCurrentPassword ? <FiEyeOff className="text-gray-400" /> : <FiEye className="text-gray-400" />}
            </button>
          </div>
          {errors.currentPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.currentPassword}</p>
          )}
        </div>

        {/* New Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiLock className="text-gray-400" />
            </div>
            <input
              type={showNewPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={ `${errors.newPassword ? 'border-red-300' : 'border-gray-300'} pl-10 w-full p-3 border  rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-900 dark:text-white`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showNewPassword ? <FiEyeOff className="text-gray-400" /> : <FiEye className="text-gray-400" />}
            </button>
          </div>
          {errors.newPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.newPassword}</p>
          )}

          {/* Password Strength Meter */}
          <div className="mt-2">
            <div className="flex items-center mb-1">
              <div className="flex-1 h-1 dark:bg-gray-900 dark:text-white bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    passwordStrength === 0 ? 'bg-gray-200' :
                    passwordStrength === 1 ? 'bg-red-500' :
                    passwordStrength === 2 ? 'bg-yellow-500' :
                    passwordStrength === 3 ? 'bg-blue-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${(passwordStrength / 4) * 100}% `}}
                ></div>
              </div>
              <span className="ml-2 text-xs text-gray-500">
                {passwordStrength === 0 ? 'Weak' :
                 passwordStrength === 1 ? 'Weak' :
                 passwordStrength === 2 ? 'Fair' :
                 passwordStrength === 3 ? 'Good' : 'Strong'}
              </span>
            </div>
            <ul className="text-xs text-gray-500 space-y-1">
              <li className={ `${newPassword.length >= 8 ? 'text-green-600' : ''} flex items-center `}>
                <FiCheck className="mr-1" /> At least 8 characters
              </li>
              <li className={ `${/[A-Z]/.test(newPassword) ? 'text-green-600' : ''} flex items-center `}>
                <FiCheck className="mr-1" /> Uppercase letter
              </li>
              <li className={`${/[0-9]/.test(newPassword) ? 'text-green-600' : ''} flex items-center `}>
                <FiCheck className="mr-1" /> Number
              </li>
              <li className={ `${/[^A-Za-z0-9]/.test(newPassword) ? 'text-green-600' : ''} flex items-center `}>
                <FiCheck className="mr-1" /> Special character
              </li>
            </ul>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiLock className="text-gray-400" />
            </div>
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={ `${errors.confirmPassword ? 'border-red-300' : 'border-gray-300'} pl-10 w-full p-3 border  rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-900 dark:text-white`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showConfirmPassword ? <FiEyeOff className="text-gray-400" /> : <FiEye className="text-gray-400" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
          )}
          {!errors.confirmPassword && confirmPassword.length > 0 && (
            <p className={ `${passwordMatch ? 'text-green-600' : 'text-red-600'} mt-1 text-sm `}>
              {passwordMatch ? 'Passwords match!' : 'Passwords do not match'}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 dark:bg-gray-900 dark:text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
            isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Updating...' : 'Change Password'}
        </button>
      </form>

      {/* Security Tips */}
      <div className="mt-6 dark:bg-gray-800 dark:text-white bg-white p-5 rounded-xl shadow-sm">
        <h3 className="font-bold text-lg mb-3">Password Security Tips</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li className="flex items-start">
            <div className="bg-purple-100 dark:bg-gray-900 dark:text-white text-green-600 p-1 rounded-full mr-3 mt-0.5">
              <FiCheck className="text-xs" />
            </div>
            <span>Use a password manager to generate and store strong passwords</span>
          </li>
          <li className="flex items-start">
            <div className="bg-purple-100 dark:bg-gray-900 dark:text-white text-green-600 p-1 rounded-full mr-3 mt-0.5">
              <FiCheck className="text-xs" />
            </div>
            <span>Never share your password with anyone, including customer support</span>
          </li>
          <li className="flex items-start">
            <div className="bg-purple-100 dark:bg-gray-900 dark:text-white text-green-600 p-1 rounded-full mr-3 mt-0.5">
              <FiCheck className="text-xs" />
            </div>
            <span>Change your password immediately if you suspect any unauthorized access</span>
          </li>
        </ul>
      </div>
    </div>
    </div>
  );
};

export default ChangePasswordPage;