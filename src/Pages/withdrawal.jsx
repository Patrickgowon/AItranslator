import React, { useState } from 'react';
import { FaMoneyBillWave, FaUniversity, FaMobileAlt, FaBitcoin } from 'react-icons/fa';


import { FiChevronDown, FiAlertCircle, FiClock, FiCheck } from 'react-icons/fi';

const WithdrawalPage = () => {
  const [withdrawalMethod, setWithdrawalMethod] = useState('bank');
  const [amount, setAmount] = useState('');
  const [bankDetails, setBankDetails] = useState({
    accountNumber: '',
    accountName: '',
    bankName: 'Select Bank'
  });
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cryptoWallet, setCryptoWallet] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const nigerianBanks = [
    'Access Bank',
    'First Bank',
    'GTBank',
    'UBA',
    'Zenith Bank',
    'Fidelity Bank',
    'Ecobank',
    'Stanbic IBTC'
  ];

  const handleWithdrawal = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 2000);
  };

  const formatAmount = (value) => {
    // Remove non-numeric characters
    const numValue = value.replace(/\D/g, '');
    // Format with commas
    return numValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className=" mx-auto p-3  dark:bg-gray-900 dark:text-white">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-green-600 mb-2">Withdraw Money</h1>
        <p className="text-gray-600">Choose your preferred withdrawal method</p>
      </div>

     

      {/* Withdrawal Methods */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setWithdrawalMethod('bank')}
          className={ `${withdrawalMethod === 'bank' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-3 text-sm font-medium `}
        >
          <div className="flex items-center justify-center gap-2">
            < FaUniversity />
            <span>Bank Transfer</span>
          </div>
        </button>
        <button
          onClick={() => setWithdrawalMethod('ussd')}
          className={ `${withdrawalMethod === 'ussd' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-3 text-sm font-medium` }
        >
          <div className="flex items-center justify-center gap-2">
            <FaMobileAlt />
            <span>USSD</span>
          </div>
        </button>
        <button
          onClick={() => setWithdrawalMethod('crypto')}
          className={ `${withdrawalMethod === 'crypto' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-3 text-sm font-medium `}
        >
          <div className="flex items-center justify-center gap-2">
            <FaBitcoin />
            <span>Crypto</span>
          </div>
        </button>
      </div>

      {/* Success Message */}
      {success && (
        <div className=" dark:bg-gray-900 dark:text-white bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg mb-6 flex items-start">
          <FiCheck className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-bold">Withdrawal Successful!</h3>
            <p className="text-sm">₦{amount} will be sent to your {withdrawalMethod === 'bank' ? 'bank account' : withdrawalMethod === 'ussd' ? 'mobile money' : 'crypto wallet'} within 24 hours.</p>
          </div>
        </div>
      )}

      {/* Withdrawal Form */}
      <form onSubmit={handleWithdrawal} className=" dark:bg-gray-800  dark:text-white bg-white p-5 rounded-xl shadow-sm">
        {/* Amount Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount to Withdraw (₦)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaMoneyBillWave className="text-gray-400" />
            </div>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(formatAmount(e.target.value))}
              placeholder="5,000"
              className=" dark:bg-gray-900 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Minimum: ₦1,000 • Fee: ₦25</p>
        </div>

        {/* Bank Transfer Form */}
        {withdrawalMethod === 'bank' && (
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
              <div className="relative">
                <select
                  value={bankDetails.bankName}
                  onChange={(e) => setBankDetails({...bankDetails, bankName: e.target.value})}
                  className=" dark:bg-gray-900 dark:text-white appearance-none w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 pr-10"
                  required
                >
                  <option disabled>Select Bank</option>
                  {nigerianBanks.map((bank, index) => (
                    <option key={index} value={bank}>{bank}</option>
                  ))}
                </select>
                <FiChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
              <input
                type="text"
                value={bankDetails.accountNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setBankDetails({...bankDetails, accountNumber: value});
                }}
                placeholder="1234567890"
                className=" dark:bg-gray-900 dark:text-white w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Account Name</label>
              <input
                type="text"
                value={bankDetails.accountName}
                onChange={(e) => setBankDetails({...bankDetails, accountName: e.target.value})}
                placeholder="Tunde Adeleke"
                className=" dark:bg-gray-900 dark:text-white w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                required
                readOnly={bankDetails.accountNumber.length === 10}
              />
              {bankDetails.accountNumber.length === 10 && (
                <p className="text-xs text-gray-500 mt-1">Account name will be verified automatically</p>
              )}
            </div>
          </div>
        )}

        {/* USSD Form */}
        {withdrawalMethod === 'ussd' && (
          <div className="mb-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500">+234</span>
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setPhoneNumber(value.replace(/^(\d{0,3})(\d{0,3})(\d{0,4}).*/, '$1 $2 $3').trim());
                  }}
                  placeholder="812 345 6789"
                  className=" dark:bg-gray-900 dark:text-white pl-14 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  required
                />
              </div>
            </div>

            <div className=" dark:bg-gray-900 dark:text-white bg-yellow-50 border border-yellow-200 text-yellow-700 p-3 rounded-lg flex items-start">
              <FiAlertCircle className="text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
              <p className="text-sm">USSD withdrawals arrive instantly but have a ₦50,000 daily limit.</p>
            </div>
          </div>
        )}

        {/* Crypto Form */}
        {withdrawalMethod === 'crypto' && (
          <div className="mb-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Wallet Address</label>
              <input
                type="text"
                value={cryptoWallet}
                onChange={(e) => setCryptoWallet(e.target.value)}
                placeholder="0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
                className=" dark:bg-gray-900 dark:text-white w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 font-mono text-sm"
                required
              />
            </div>

            <div className=" dark:bg-gray-900 dark:text-white bg-purple-50 border border-purple-200 text-green-700 p-3 rounded-lg flex items-start">
              <FiAlertCircle className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium mb-1">Crypto withdrawals take 1-3 hours to process</p>
                <p className="text-xs">Exchange rate: 1 BTC = ₦24,350,000</p>
              </div>
            </div>
          </div>
        )}

        {/* Processing Time */}
        <div className="flex items-center text-sm text-gray-500 mb-6">
          <FiClock className="mr-2" />
          <span>
            {withdrawalMethod === 'bank' && 'Processed within 24 hours'}
            {withdrawalMethod === 'ussd' && 'Instant delivery'}
            {withdrawalMethod === 'crypto' && '1-3 hours processing'}
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white ring-1 ring-gray-200 dark:bg-gray-900 dark:text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 ${
            isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Processing...' : 'Withdraw Funds'}
        </button>
      </form>

      {/* Security Assurance */}
      <div className="mt-6 text-center text-xs text-gray-500">
        <p>Your transactions are secured with bank-level encryption</p>
      </div>
    </div>
  );
};

export default WithdrawalPage;