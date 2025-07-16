import React, { useState } from 'react';
import {Link} from 'react-router-dom'
import { FiArrowUpRight, FiArrowDownLeft, FiCreditCard, FiPlus, FiRefreshCw, FiSearch } from 'react-icons/fi';
import WithdrawalPage from './withdrawal';
import AddMoneyPage from './addmoney';
import Userdashheader from '../component/userdashheader';

const WalletPage = () => {
  const [activeTab, setActiveTab] = useState('transactions');
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [data, setData] = useState(1);
  
  // Sample data
  const walletBalance = 185430;
  const virtualCards = [
    { id: 1, last4: '4567', balance: 25000, frozen: false },
    { id: 2, last4: '8912', balance: 5000, frozen: true }
  ];
  
  const transactions = [
    { id: 1, type: 'deposit', amount: 50000, description: 'Bank Transfer', date: '2 Oct 2023', time: '10:45 AM' },
    { id: 2, type: 'withdrawal', amount: 20000, description: 'Withdrawal to Access Bank', date: '1 Oct 2023', time: '3:20 PM' },
    { id: 3, type: 'payment', amount: 15000, description: 'Jumia Purchase', date: '30 Sep 2023', time: '9:15 AM' },
    { id: 4, type: 'deposit', amount: 30000, description: 'Ajo Contribution', date: '28 Sep 2023', time: '4:30 PM' }
  ];

  return (
    <div className=' mt-14  dark:bg-gray-900 dark:text-white '>
        <div className='absolute left-0'>
        <Userdashheader />
        </div>
        <div className="p-4 md:p-6 ">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6 ">
        <h1 className="sm:text-2xl text-1xl font-bold text-gray-800">My Wallet</h1>
        <button 
          onClick={() => setBalanceVisible(!balanceVisible)}
          className="text-green-600 text-sm font-medium"
        >
          {balanceVisible ? 'Hide Balance' : 'Show Balance'}
        </button>
      </div>
      
      {/* Balance Card */}
      <div className="bg-gradient-to-r  bg-green-600   dark:bg-gray-800 dark:text-white text-white p-6 rounded-sm shadow-lg mb-6 ">
        <p className="text-purple-100 mb-1">Total Balance</p>
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">
            {balanceVisible ? `₦${walletBalance.toLocaleString()}` : '••••••'}
          </h2>
          <button className="bg-white bg-opacity-20 p-2 rounded-full">
            <FiRefreshCw className="text-lg" />
          </button>
        </div>
        <div className="flex space-x-4 mt-6">
          <button onClick={() => setData(3)} className="flex-1 bg-white bg-opacity-10 hover:bg-opacity-20 backdrop-blur-sm py-3 rounded-lg flex items-center justify-center space-x-2">
            <FiArrowDownLeft className="text-lg" />
            <span>Add Money</span>
          </button>
          <button onClick={() => setData(2)} className="flex-1 bg-white bg-opacity-10 hover:bg-opacity-20 backdrop-blur-sm py-3 rounded-lg flex items-center justify-center space-x-2">
            <FiArrowUpRight className="text-lg" />
            <span>Withdraw</span>
            
          </button>
        </div>
      </div>
      <div className={ data == 1?'' : 'hidden'}>
          {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6 ">
        <button
          onClick={() => setActiveTab('transactions')}
          className={ `${activeTab === 'transactions' ? 'text-green-600 border-b-2 border-purple-600' : 'text-gray-500'} pb-3 px-4 font-medium` }
        >
          Transactions
        </button>
        <button
          onClick={() => setActiveTab('cards')}
          className={ `${activeTab === 'cards' ? 'text-red-600 border-b-2 border-purple-600' : 'text-gray-500'} pb-3 px-4 font-medium `}
        >
          My Cards
        </button>
      </div>
      
      {/* Search Bar */}
      <div className="relative mb-6 ">
        <FiSearch className="absolute left-3 top-3.5 text-gray-400" />
        <input
          type="text"
          placeholder="Search transactions..."
          className="w-full pl-10 pr-4 py-2.5 dark:bg-gray-800 dark:text-white border  rounded-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
        />
      </div>
      
      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <div className="space-y-4">
          {transactions.map((txn) => (
            <div key={txn.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center dark:bg-gray-800 dark:text-white">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  txn.type === 'deposit' ? 'bg-green-100 text-green-600' : 
                  txn.type === 'withdrawal' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {txn.type === 'deposit' ? <FiArrowDownLeft /> : 
                   txn.type === 'withdrawal' ? <FiArrowUpRight /> : <FiCreditCard />}
                </div>
                <div>
                  <h3 className="font-medium">{txn.description}</h3>
                  <p className="text-sm text-gray-500">{txn.date} • {txn.time}</p>
                </div>
              </div>
              <div className={`text-right ${
                txn.type === 'deposit' ? 'text-green-600' : 
                txn.type === 'withdrawal' ? 'text-red-600' : 'text-blue-600'
              }`}>
                <p className="font-medium">
                  {txn.type === 'deposit' ? '+' : '-'}₦{txn.amount.toLocaleString()}
                </p>
                <p className="text-xs text-gray-400">
                  {txn.type === 'deposit' ? 'Deposit' : 
                   txn.type === 'withdrawal' ? 'Withdrawal' : 'Payment'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Cards Tab */}
      {activeTab === 'cards' && (
        <div className="space-y-4">
          {/* Virtual Cards */}
          {virtualCards.map((card) => (
            <div key={card.id} className="bg-gradient-to-r dark:bg-gray-800  dark:text-white bg-red-600 text-white p-5 rounded-sm shadow-lg">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs opacity-80 mb-1">Virtual Card</p>
                  <p className="font-mono text-xl mb-6">•••• •••• •••• {card.last4}</p>
                  <p className="text-sm">Balance: ₦{card.balance.toLocaleString()}</p>
                </div>
                <button 
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    card.frozen ? 'bg-gray-300 text-blue-800' : 'bg-white dark:bg-gray-900 dark:text-white text-blue-800'
                  }`}
                >
                  {card.frozen ? 'Frozen' : 'Active'}
                </button>
              </div>
              <div className="flex space-x-3 mt-6">
                <button className="flex-1 bg-white dark:bg-gray-900 dark:text-white bg-opacity-10 hover:bg-opacity-20 backdrop-blur-sm py-2 rounded-lg text-sm">
                  {card.frozen ? 'Unfreeze' : 'Freeze'}
                </button>
                <button className="flex-1 bg-white dark:bg-gray-900 dark:text-white bg-opacity-10 hover:bg-opacity-20 backdrop-blur-sm py-2 rounded-lg text-sm">
                  Details
                </button>
              </div>
            </div>
          ))}
          
          {/* Add New Card */}
          <button className="w-full border-2 border-dashed border-gray-300 hover:border-purple-500 rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 hover:text-purple-600 transition-colors">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-3">
              <FiPlus className="text-xl" />
            </div>
            <p className="font-medium">Add New Virtual Card</p>
          </button>
          
          {/* Card Controls */}
          <div className="bg-white dark:bg-gray-900 dark:text-white p-5 rounded-xl shadow-sm mt-6">
            <h3 className="font-bold text-lg mb-4">Card Settings</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Online Payments</p>
                  <p className="text-sm text-gray-500">Allow card use on websites</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Daily Limit</p>
                  <p className="text-sm text-gray-500">₦50,000 per day</p>
                </div>
                <button className="text-blue-600 text-sm font-medium">Edit</button>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">ATM Withdrawals</p>
                  <p className="text-sm text-gray-500">Disabled for virtual cards</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
      <section>
        {data == 2 && <WithdrawalPage/>}
        {data == 3 && <AddMoneyPage/>}
      </section>
      
    </div>
    </div>
  );
};

export default WalletPage;