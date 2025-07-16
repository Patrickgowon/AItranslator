import React, { useState } from 'react';
import { FiLock, FiRefreshCw, FiMail, FiPhone, FiCheck, FiAlertTriangle } from 'react-icons/fi';

const TwoFactorAuthPage = () => {
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [method, setMethod] = useState('email'); // 'email' or 'sms'

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (otp.length !== 6) {
      setError('OTP must be 6 digits');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setOtp('');
    }, 1500);
  };

  const handleResend = () => {
    // Resend logic here
    console.log(`Resending OTP via ${method}`);
  };

  return (
    <div className="mt-14 max-w-md mx-auto p-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-green-600 mb-2">Two-Factor Authentication</h1>
        <p className="text-gray-600">Enter the 6-digit code sent to your {method === 'email' ? 'email' : 'phone'}</p>
      </div>

      {/* Security Alert */}
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 p-4 rounded-lg mb-6 flex items-start">
        <FiAlertTriangle className="text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
        <div>
          <h3 className="font-bold mb-1">Security Notice</h3>
          <p className="text-sm">Never share this code with anyone, including Smartsave support.</p>
        </div>
      </div>

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg mb-6 flex items-start">
          <FiCheck className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-bold">Verification Successful!</h3>
            <p className="text-sm">Your account is now secure.</p>
          </div>
        </div>
      )}

      {/* OTP Form */}
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl shadow-sm">
        {/* OTP Input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiLock className="text-gray-400" />
            </div>
            <input
              type="text"
              value={otp}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                setOtp(value);
              }}
              className={ `${error ? 'border-red-300' : 'border-gray-300'} pl-10 w-full p-3 border  rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500`}
              placeholder="123456"
              maxLength="6"
            />
          </div>
          {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>

        {/* Method Toggle */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setMethod('email')}
              className={ `${method === 'email' ? 'text-green-600 font-medium' : 'text-gray-500'} flex items-center text-sm `}
            >
              <FiMail className="mr-1" /> Email
            </button>
            <button
              type="button"
              onClick={() => setMethod('sms')}
              className={ `${method === 'sms' ? 'text-green-600 font-medium' : 'text-gray-500'} flex items-center text-sm` }
            >
              <FiPhone className="mr-1" /> SMS
            </button>
          </div>
          <button
            type="button"
            onClick={handleResend}
            className="text-sm text-green-600 hover:text-green-700 flex items-center"
          >
            <FiRefreshCw className="mr-1" /> Resend Code
          </button>
        </div>
        

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || otp.length !== 6}
          className={`w-full py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
            isSubmitting || otp.length !== 6 ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Verifying...' : 'Verify'}
        </button>
      </form>

      {/* Security Tips */}
      <div className="mt-6 bg-white p-5 rounded-xl shadow-sm">
        <h3 className="font-bold text-lg mb-3">Why 2FA Matters</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li className="flex items-start">
            <div className="bg-purple-100 text-green-600 p-1 rounded-full mr-3 mt-0.5">
              <FiCheck className="text-xs" />
            </div>
            <span>Blocks 99.9% of unauthorized login attempts</span>
          </li>
          <li className="flex items-start">
            <div className="bg-purple-100 text-green-600 p-1 rounded-full mr-3 mt-0.5">
              <FiCheck className="text-xs" />
            </div>
            <span>Required for high-security actions (transfers, profile changes)</span>
          </li>
          <li className="flex items-start">
            <div className="bg-purple-100 text-green-600 p-1 rounded-full mr-3 mt-0.5">
              <FiCheck className="text-xs" />
            </div>
            <span>Codes expire after 5 minutes for your protection</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default TwoFactorAuthPage;