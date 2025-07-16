import React, { useState } from 'react';
import { FiUser, FiMail, FiPhone, FiEye, FiEyeOff, FiLock, FiArrowRight } from 'react-icons/fi';
import Header from '../component/header';


const SignUpPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    bvn: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Format phone number automatically
    if (name === 'phone') {
      const formattedValue = value
        .replace(/\D/g, '') // Remove non-digits
        .replace(/^(\d{0,4})(\d{0,3})(\d{0,4}).*/, '$1 $2 $3') // Add spaces
        .trim();
      setFormData({...formData, [name]: formattedValue});
      return;
    }
    
    // Format BVN (11 digits)
    if (name === 'bvn' && value.length <= 11) {
      setFormData({...formData, [name]: value.replace(/\D/g, '')});
      return;
    }
    
    setFormData({...formData, [name]: value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle signup logic here
    console.log('Form submitted:', formData);
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen mt-10 bg-gray-50 flex  justify-center py-12 px-4  text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
        <Header/> 
      <div className="max-w-md mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-600 mb-2">Create Account</h1>
          <p className="text-gray-600">
            {currentStep === 1 && "Start your financial journey with us"}
            {currentStep === 2 && "Secure your account"}
            {currentStep === 3 && "Verify your identity"}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                currentStep >= step ? 'bg-green-600 dark:bg-gray-800 dark:text-white text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {step}
              </div>
              <span className={`text-xs mt-1 ${
                currentStep >= step ? 'text-green-600 font-medium' : 'text-gray-500'
              }`}>
                {step === 1 && 'Basic Info'}
                {step === 2 && 'Security'}
                {step === 3 && 'BVN'}
              </span>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white  p-6 rounded-xl shadow-sm  text-gray-900 dark:bg-gray-800 dark:text-white transition-colors duration-300">
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="dark:bg-gray-900 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="FullName"
                  />
                </div>
              </div>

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
                    placeholder="Email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiPhone className=" text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    maxLength={11}
                    className="dark:bg-gray-900 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="PhoneNumber"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Enter your Nigerian number</p>
              </div>
            </div>
          )}

          {/* Step 2: Security */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="dark:bg-gray-900 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500  focus:border-green-500"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? <FiEyeOff className="text-gray-400" /> : <FiEye className="text-gray-400" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">Minimum 8 characters</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="dark:bg-gray-900 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-start mt-4">
                <div className="flex items-center h-5">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    required
                    className="dark:bg-gray-900 dark:text-white focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="terms" className="font-medium text-gray-700">
                    I agree to the <a href="#" className="text-green-600 hover:text-green-500">Terms</a> and <a href="#" className="text-green-600 hover:text-green-500">Privacy Policy</a>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: BVN Verification */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="bg-purple-50 dark:bg-gray-900 dark:text-white p-4 rounded-lg border border-purple-100">
                <h3 className="font-medium text-green-800 mb-2">Secure BVN Verification</h3>
                <p className="text-sm text-green-600">Your BVN helps us verify your identity and protect your account.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bank Verification Number (BVN)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    
                  </div>
                  <input
                    type="text"
                    name="bvn"
                    value={formData.bvn}
                    onChange={handleChange}
                    required
                    maxLength={11}
                    pattern="\d{11}"
                    className="dark:bg-gray-900 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="12345678901"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">11-digit number from your bank</p>
              </div>

              <div className="dark:bg-gray-900 dark:text-white bg-yellow-50 p-4 rounded-lg border border-yellow-100 mt-4">
                <p className="text-sm text-yellow-700">We only verify your identity and don't store your BVN details.</p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-6 flex justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700"
              >
                Back
              </button>
            ) : (
              <div></div> // Empty div for spacing
            )}

            {currentStep < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-4 py-2 dark:bg-gray-900 dark:text-white bg-green-600 text-white rounded-lg flex items-center"
                disabled={currentStep === 1 && (!formData.fullName || !formData.email || !formData.phone)}
              >
                Next <FiArrowRight className="ml-2" />
              </button>
            ) : (
              <button
                type="submit"
                className="px-4  py-2 dark:bg-gray-900 dark:text-white bg-green-600 text-white rounded-lg w-full"
                disabled={!acceptTerms || !formData.bvn || formData.bvn.length !== 11}
              >
                Complete Sign Up
              </button>
            )}
          </div>
        </form>

        {/* Login Link */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="text-green-600 font-medium">Log in</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;