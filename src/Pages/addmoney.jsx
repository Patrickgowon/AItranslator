import React, { useState } from 'react';
import {FaUniversity, FaMobileAlt, FaCreditCard, FaLink } from 'react-icons/fa';
import { FiChevronDown, FiCopy, FiArrowRight } from 'react-icons/fi';

const AddMoneyPage = () => {
  const [depositMethod, setDepositMethod] = useState('bank'); // 'bank', 'ussd', 'card', 'link'
  const [amount, setAmount] = useState('');
  const [copied, setCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  // Sample account details
  const bankDetails = {
    bankName: "Providus Bank",
    accountNumber: "1234567890",
    accountName: "SMARTSAVE TECHNOLOGIES",
    reference: "USER123"
  };

  const formatAmount = (value) => {
    const numValue = value.replace(/\D/g, '');
    return numValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleDeposit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
    }, 2000);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className=" mx-auto p-4 dark:bg-gray-900 dark:text-white">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-green-600 mb-2">Add Money</h1>
        <p className="text-gray-600">Fund your wallet using any method</p>
      </div>

      {/* Balance Card */}
      

      {/* Deposit Methods */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        <button
          onClick={() => setDepositMethod('bank')}
          className={ `${depositMethod === 'bank' ?  'bg-purple-100 text-green-600 dark:bg-gray-900 dark:text-white ring-1 ring-gray-200' : '  dark:bg-gray-900 dark:text-white bg-gray-100 text-gray-600'} p-2 rounded-lg flex flex-col items-center` }
        >
          <FaUniversity className="text-lg mb-1" />
          <span className="text-xs">Bank Transfer</span>
        </button>
        <button
          onClick={() => setDepositMethod('ussd')}
          className={ `${depositMethod === 'ussd' ? 'bg-purple-100 text-green-600 dark:bg-gray-900 dark:text-white ring-1 ring-gray-200' : 'dark:bg-gray-900 ring-gray-200 dark:text-white bg-gray-100 text-gray-600'} p-2 rounded-lg flex flex-col items-center` }
        >
          <FaMobileAlt className="text-lg mb-1" />
          <span className="text-xs">USSD</span>
        </button>
        <button
          onClick={() => setDepositMethod('card')}
          className={ `${depositMethod === 'card' ? ' bg-purple-100 text-green-600 ring-1 dark:bg-gray-900 dark:text-white ring-gray-200' : 'dark:bg-gray-900 dark:text-white bg-gray-100 text-gray-600'} p-2 rounded-lg flex flex-col items-center `}
        >
          <FaCreditCard className="text-lg mb-1" />
          <span className="text-xs">Debit Card</span>
        </button>
        <button
          onClick={() => setDepositMethod('link')}
          className={ `${depositMethod === 'link' ? 'bg-purple-100 text-green-600 dark:bg-gray-900 dark:text-white ring-1 ring-gray-200' : 'bg-gray-100 text-gray-600 dark:bg-gray-900 dark:text-white'} p-2 rounded-lg flex flex-col items-center `}
        >
          <FaLink className="text-lg mb-1" />
          <span className="text-xs">Payment Link</span>
        </button>
      </div>

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 dark:bg-gray-900 dark:text-white border border-green-200 text-green-700 p-4 rounded-lg mb-6">
          <h3 className="font-bold">Deposit Successful!</h3>
          <p className="text-sm">₦{amount} has been added to your wallet balance.</p>
        </div>
      )}

      {/* Deposit Form */}
      <form onSubmit={handleDeposit} className="bg-white dark:bg-gray-800 dark:text-white p-5 rounded-xl shadow-sm mb-6">
        {/* Amount Input */}
        <div className="mb-6 dark:bg-gray-800 dark:text-white">
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount to Deposit (₦)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaUniversity className="text-gray-400" />
            </div>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(formatAmount(e.target.value))}
              placeholder="5,000"
              className="ring-gray-200 ring-1  dark:bg-gray-800 dark:text-white pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Minimum: ₦1,000</p>
        </div>

        {/* Bank Transfer Method */}
        {depositMethod === 'bank' && (
          <div className="space-y-4 mb-6 dark:bg-gray-900 dark:text-white">
            <div className="bg-purple-50 p-4 rounded-lg  dark:bg-gray-900 dark:text-white border border-purple-100">
              <h3 className="font-medium text-green-800 mb-2">Bank Transfer Instructions</h3>
              <p className="text-sm text-green-600 mb-3">Transfer money to the account below and it will reflect automatically</p>
              
              <div className="space-y-3 dark:bg-gray-900 dark:text-white">
                <div>
                  <p className="text-xs text-gray-500">Bank Name</p>
                  <div className="flex justify-between items-center p-2 bg-white dark:bg-gray-900 dark:text-white rounded border">
                    <span className="font-medium">{bankDetails.bankName}</span>
                    <button 
                      type="button"
                      onClick={() => copyToClipboard(bankDetails.bankName)}
                      className="text-green-600 hover:text-green-800"
                    >
                      <FiCopy />
                    </button>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-gray-500">Account Number</p>
                  <div className="flex justify-between items-center p-2  bg-white dark:bg-gray-900 dark:text-white rounded border">
                    <span className="font-mono font-medium">{bankDetails.accountNumber}</span>
                    <button 
                      type="button"
                      onClick={() => copyToClipboard(bankDetails.accountNumber)}
                      className="text-green-600 hover:text-green-800"
                    >
                      <FiCopy />
                    </button>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-gray-500">Account Name</p>
                  <div className="flex justify-between items-center p-2 bg-white  dark:bg-gray-900 dark:text-white rounded border">
                    <span className="font-medium">{bankDetails.accountName}</span>
                    <button 
                      type="button"
                      onClick={() => copyToClipboard(bankDetails.accountName)}
                      className="text-green-600 hover:text-green-800"
                    >
                      <FiCopy />
                    </button>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-gray-500">Reference/Narration</p>
                  <div className="flex justify-between items-center p-2  dark:bg-gray-900 dark:text-white bg-white rounded border">
                    <span className="font-mono">{bankDetails.reference}</span>
                    <button 
                      type="button"
                      onClick={() => copyToClipboard(bankDetails.reference)}
                      className="text-green-600 hover:text-green-800"
                    >
                      <FiCopy />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className=" dark:bg-gray-900 dark:text-white bg-yellow-50 border border-yellow-200 text-yellow-700 p-3 rounded-lg flex items-start">
              <div>
                <p className="text-sm font-medium mb-1">Important Notice</p>
                <p className="text-xs">Use the exact reference number for automatic processing. Transfers take 1-5 minutes to reflect.</p>
              </div>
            </div>
          </div>
        )}

        {/* USSD Method */}
        {depositMethod === 'ussd' && (
          <div className="mb-6">
            <div className="bg-purple-50  dark:bg-gray-900 dark:text-white p-4 rounded-lg border border-purple-100 mb-4">
              <h3 className="font-medium text-green-800 mb-2">USSD Deposit Instructions</h3>
              <div className="bg-black text-white p-3 rounded font-mono text-sm mb-3">
                123*Amount{bankDetails.accountNumber}#
              </div>
              <p className="text-sm text-green-600">Dial this code on your mobile banking USSD to deposit instantly</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3  dark:bg-gray-900 ring-1 ring-gray-200 dark:text-white bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Example for ₦5,000:</span>
                <div className="flex items-center">
                  <span className="font-mono bg-black text-white px-2 py-1 rounded text-sm">123*5000{bankDetails.accountNumber}#</span>
                  <button 
                    type="button"
                    onClick={() => copyToClipboard(`*123*5000*${bankDetails.accountNumber}#`)}
                    className="ml-2 text-green-600 hover:text-green-800"
                  >
                    <FiCopy />
                  </button>
                </div>
              </div>
              
              <div className=" dark:bg-gray-900 dark:text-white bg-blue-50 border border-blue-200 text-blue-700 p-3 rounded-lg">
                <p className="text-xs">Works with GTBank, Zenith, Access, UBA, and other Nigerian banks</p>
              </div>
            </div>
          </div>
        )}

        {/* Debit Card Method */}
        {depositMethod === 'card' && (
          <div className="mb-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full p-3 border border-gray-300  dark:bg-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full p-3 border border-gray-300  dark:bg-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full p-3 border border-gray-300  dark:bg-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
                <input
                  type="text"
                  placeholder="Tunde Adeleke"
                  className="w-full p-3 border border-gray-300 rounded-lg  dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>
            
            <div className="bg-gray-50 p-3 rounded-lg mt-4 flex items-start  dark:bg-gray-900 dark:text-white">
              <div>
                <p className="text-xs text-gray-500">Secured by:</p>
                <div className="flex space-x-2 mt-1">
                  <img src="https://via.placeholder.com/40x25?text=Mastercard" alt="Mastercard" className="h-6" />
                  <img src="https://via.placeholder.com/40x25?text=Visa" alt="Visa" className="h-6" />
                  <img src="https://via.placeholder.com/40x25?text=Verve" alt="Verve" className="h-6" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Link Method */}
        {depositMethod === 'link' && (
          <div className="mb-6">
            <div className=" dark:bg-gray-900 dark:text-white bg-purple-50 p-4 rounded-lg border border-purple-100 mb-4">
              <h3 className="font-medium text-green-800 mb-2">Payment Link</h3>
              <p className="text-sm text-green-600 mb-3">Share this link to receive payments directly to your wallet</p>
              
              <div className="flex items-center  dark:bg-gray-900 dark:text-white bg-white p-2 rounded border">
                <span className="flex-1 truncate text-sm">https://SmartSaver.ng/pay/user123</span>
                <button 
                  type="button"
                  onClick={() => copyToClipboard("https://saveamilli.ng/pay/user123")}
                  className="ml-2 text-green-600 hover:text-green-800 flex items-center"
                >
                  <FiCopy className="mr-1" />
                  <span className="text-xs">Copy</span>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <button className=" dark:bg-gray-900 dark:text-white bg-gray-100 text-gray-800 p-2 rounded-lg flex items-center justify-center text-sm">
                <img src="https://via.placeholder.com/20x20?text=WA" alt="WhatsApp" className="mr-2" />
                WhatsApp
              </button>
              <button className="bg-gray-100  dark:bg-gray-900 dark:text-white text-gray-800 p-2 rounded-lg flex items-center justify-center text-sm">
                <img src="https://via.placeholder.com/20x20?text=TG" alt="Telegram" className="mr-2" />
                Telegram
              </button>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isProcessing || !amount}
          className={`w-full py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white  dark:bg-gray-900 ring-1 ring-gray-200 dark:text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
            isProcessing || !amount ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isProcessing ? 'Processing...' : (
            <>
              {depositMethod === 'bank' && 'I have made the transfer'}
              {depositMethod === 'ussd' && 'I have dialed the USSD code'}
              {depositMethod === 'card' && 'Pay ₦' + amount}
              {depositMethod === 'link' && 'Generate Payment Link'}
            </>
          )}
        </button>
      </form>

      {/* Copy Feedback */}
      {copied && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg text-sm">
          Copied to clipboard!
        </div>
      )}
    </div>
  );
};

export default AddMoneyPage;