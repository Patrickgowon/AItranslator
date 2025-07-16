import React, { useState } from 'react';
import { FiChevronDown } from "react-icons/fi";
import {Menu,X} from 'lucide-react'

import {
  FiHome, FiUsers, FiDollarSign, FiPieChart, FiSettings, FiBell, 
  FiSearch, FiArrowUp, FiArrowDown, FiCreditCard, FiUser, FiFileText,
  FiAlertTriangle, FiMail, FiMessageSquare, FiActivity, FiGift, FiServer
} from 'react-icons/fi';
import {Link} from 'react-router-dom'
import UsersPage from './users';
import TransactionsPage from './transaction';
import AnalyticsPage from './analysticp';
import SavingsPlansPage from './savingplans';
import KYCHubPage from './kycp';
import SupportPage from './support';
import FraudAlertsPage from './frutalert';
import PayoutsPage from './payout';
import MarketingPage from './marketing';
import SettingsPage2 from './settings';
import SystemHealthPage from './systemhealth';

const SuperAdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [kycFilter, setKycFilter] = useState('pending');
  const [data, setData] = useState(1);
  const [showMenu,setShowMenu] = useState(false);

  const navToggle = (value) =>{
    setData(value);
    showMenu(false);
  }

  // Sample Data
  const stats = [
    { title: "Total Users", value: "5,842", change: "+8.2%", icon: <FiUsers className="text-green-500" /> },
    { title: "Transactions", value: "₦28.7M", change: "+14%", icon: <FiDollarSign className="text-green-500" /> },
    { title: "Active Savings", value: "3,291", change: "+3.1%", icon: <FiPieChart className="text-blue-500" /> },
    { title: "Fraud Alerts", value: "12", change: "-5%", icon: <FiAlertTriangle className="text-red-500" /> },
  ];

  const savingsPlans = [
    { id: 1, name: "Daily Mili", duration: "30 days", interest: "5%", status: "active" },
    { id: 2, name: "Target Savings", duration: "Custom", interest: "7%", status: "paused" },
  ];

  const kycSubmissions = [
    { id: 1, user: "Adebola Johnson", type: "Driver's License", date: "2 mins ago", status: "pending" },
    { id: 2, user: "Grace Oluwale", type: "International Passport", date: "1 hour ago", status: "pending" },
  ];

  const fraudAlerts = [
    { id: 1, user: "User#4821", amount: "₦1,200,000", type: "Rapid Withdrawal", risk: "High" },
    { id: 2, user: "User#3912", amount: "₦750,000", type: "Unusual Login", risk: "Medium" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* --- SIDEBAR --- */}
      <div className={`bg-white shadow-md ${sidebarOpen ? 'w-64' : 'w-20'}  transition-all duration-300 hidden sm:block`}>
        <div className="p-4 flex items-center justify-between border-b">
          {sidebarOpen ? (
            <h1 className="text-xl font-bold text-green-600">SmartSaver</h1>
          ) : (
            <span className="text-green-600 text-2xl">SM</span>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500">
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        <nav className="mt-6 flex flex-col gap-3">
            <Link onClick={() =>setData(1)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiHome className='mt-1'/>{sidebarOpen ?<p>Dashboard</p> :'' }</Link>
            <Link onClick={() =>setData(2)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiUsers className='mt-1'/>{sidebarOpen ?<p>Users</p> :'' }</Link>
            <Link onClick={() =>setData(3)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiCreditCard className='mt-1'/>{sidebarOpen ?<p>Transactions</p> :'' }</Link>
            <Link onClick={() =>setData(4)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiPieChart className='mt-1'/>{sidebarOpen ?<p>Analytics</p> :'' }</Link>
            <Link onClick={() =>setData(5)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiFileText className='mt-1'/>{sidebarOpen ?<p> Savings Plans</p> :'' }</Link>
            <Link onClick={() =>setData(6)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiUser className='mt-1'/>{sidebarOpen ?<p>KYC Hub</p> :'' }</Link>
            <Link onClick={() =>setData(7)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiAlertTriangle className='mt-1'/>{sidebarOpen ?<p>Fraud Alerts</p> :'' }</Link>
            <Link onClick={() =>setData(8)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiMessageSquare className='mt-1'/>{sidebarOpen ?<p>Support</p> :'' }</Link>
            <Link onClick={() =>setData(9)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiDollarSign className='mt-1'/>{sidebarOpen ?<p>Payouts</p> :'' }</Link>
            <Link onClick={() =>setData(10)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiGift className='mt-1'/>{sidebarOpen ?<p>Marketing</p> :'' }</Link>
            <Link onClick={() =>setData(11)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiServer className='mt-1'/>{sidebarOpen ?<p>System Health</p> :'' }</Link>
            <Link onClick={() =>setData(12)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiSettings className='mt-1'/>{sidebarOpen ?<p>Settings</p> :'' }</Link>
             
        </nav>

      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 overflow-auto ">
        {/* Top Bar */}
        <header className="bg-white shadow-sm fixed  sm:w-[82%] w-full p-4 flex  items-center justify-between">
          <button className=' sm:hidden block pr-3'>
          {showMenu ?<X onClick={() =>setShowMenu(false)}/> : <Menu onClick={() =>setShowMenu(true)}/>}
          </button>
          <div className="relative w-64">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="h-6 pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
              <FiBell />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-2 ">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <FiUser className="text-purple-600" />
              </div>
              {sidebarOpen && <span className="font-medium ">Admin</span>}
            </div>
          </div>
          
        </header>
          <div className={ `${showMenu == true ? '' : 'hidden'} bg-white shadow-lg  absolute h-[100vh] z-50 mt-[4.6rem] p-6  w-fit`}>
            <nav className="mt-6 flex flex-col gap-3">
              <Link onClick={() =>navToggle(1)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiHome className='mt-1'/>{sidebarOpen ?<p>Dashboard</p> :'' }</Link>
              <Link onClick={() =>setData(2)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiUsers className='mt-1'/>{sidebarOpen ?<p>Users</p> :'' }</Link>
              <Link onClick={() =>setData(3)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiCreditCard className='mt-1'/>{sidebarOpen ?<p>Transactions</p> :'' }</Link>
              <Link onClick={() =>setData(4)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiPieChart className='mt-1'/>{sidebarOpen ?<p>Analytics</p> :'' }</Link>
              <Link onClick={() =>setData(5)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiFileText className='mt-1'/>{sidebarOpen ?<p> Savings Plans</p> :'' }</Link>
              <Link onClick={() =>setData(6)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiUser className='mt-1'/>{sidebarOpen ?<p>KYC Hub</p> :'' }</Link>
              <Link onClick={() =>setData(7)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiAlertTriangle className='mt-1'/>{sidebarOpen ?<p>Fraud Alerts</p> :'' }</Link>
              <Link onClick={() =>setData(8)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiMessageSquare className='mt-1'/>{sidebarOpen ?<p>Support</p> :'' }</Link>
              <Link onClick={() =>setData(9)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiDollarSign className='mt-1'/>{sidebarOpen ?<p>Payouts</p> :'' }</Link>
              <Link onClick={() =>setData(10)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiGift className='mt-1'/>{sidebarOpen ?<p>Marketing</p> :'' }</Link>
              <Link onClick={() =>setData(11)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiServer className='mt-1'/>{sidebarOpen ?<p>System Health</p> :'' }</Link>
              <Link onClick={() =>setData(12)} className=' flex gap-3 text-lg p-1 pl-6 text-gray-600 hover:bg-green-50'><FiSettings className='mt-1'/>{sidebarOpen ?<p>Settings</p> :'' }</Link>
              
            </nav>
          </div>

        {/* Dashboard Content */}
        <main className={ `${ data == 1? '' : 'hidden'} p-6 mt-16 px-3 `}>
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white  p-6 rounded-xl shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gray-500 text-sm">{stat.title}</p>
                    <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  </div>
                  <div className="p-2 bg-gray-100 rounded-lg">{stat.icon}</div>
                </div>
                <p className={`mt-3 text-sm flex items-center ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'} `}>
                  {stat.change.startsWith('+') ? <FiArrowUp className="mr-1" /> : <FiArrowDown className="mr-1" />}
                  {stat.change}
                </p>
              </div>
            ))}
          </div>

          {/* Multi-Feature Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Savings Plans */}
            <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-1">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Savings Plans</h3>
                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                  Manage
                </button>
              </div>
              <div className="space-y-4">
                {savingsPlans.map((plan) => (
                  <div key={plan.id} className="border-b pb-3">
                    <div className="flex justify-between">
                      <h4 className="font-medium">{plan.name}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        plan.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {plan.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{plan.duration} • {plan.interest} interest</p>
                  </div>
                ))}
              </div>
            </div>

            {/* KYC Hub */}
            <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-1">
              <div className="flex justify-between items-center mb-4">
                <h3 className="sm:text-lg text-sm font-bold">KYC Verification</h3>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setKycFilter('pending')}
                    className={`text-xs px-2 py-1 rounded-full ${kycFilter === 'pending' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}
                  >
                    Pending
                  </button>
                  <button 
                    onClick={() => setKycFilter('approved')}
                    className={`text-xs px-2 py-1 rounded-full ${kycFilter === 'approved' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}
                  >
                    Approved
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                {kycSubmissions
                  .filter(item => item.status === kycFilter)
                  .map((kyc) => (
                    <div key={kyc.id} className="flex justify-between items-center border-b pb-3">
                      <div>
                        <h4 className="font-medium text-sm">{kyc.user}</h4>
                        <p className="text-sm text-gray-500">{kyc.type}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-sm text-green-600 hover:text-green-800">
                          Approve
                        </button>
                        <button className="text-sm text-red-600 hover:text-red-800">
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Fraud Alerts */}
            <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-1">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Fraud Alerts</h3>
                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                  2 New
                </span>
              </div>
              <div className="space-y-4">
                {fraudAlerts.map((alert) => (
                  <div key={alert.id} className="border-l-4 border-red-500 pl-3">
                    <div className="flex justify-between">
                      <h4 className="font-medium">{alert.user}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        alert.risk === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {alert.risk} Risk
                      </span>
                    </div>
                    <p className="text-sm mt-1">{alert.type} • {alert.amount}</p>
                    <div className="flex space-x-2 mt-2">
                      <button className="text-xs bg-red-600 text-white px-2 py-1 rounded">
                        Freeze
                      </button>
                      <button className="text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded">
                        Ignore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Health & Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            {/* System Health */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-bold mb-4">System Health</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span>API: Operational</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span>Database: Normal</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  <span>Email Service: Delays</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-2">
              <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button className="bg-purple-50 text-purple-600 p-3 rounded-lg flex flex-col items-center">
                  <FiMail className="text-xl mb-1" />
                  <span className="text-xs">Send Email</span>
                </button>
                <button className="bg-blue-50 text-blue-600 p-3 rounded-lg flex flex-col items-center">
                  <FiGift className="text-xl mb-1" />
                  <span className="text-xs">Create Promo</span>
                </button>
                <button className="bg-green-50 text-green-600 p-3 rounded-lg flex flex-col items-center">
                  <FiDollarSign className="text-xl mb-1" />
                  <span className="text-xs">Run Payouts</span>
                </button>
                <button className="bg-yellow-50 text-yellow-600 p-3 rounded-lg flex flex-col items-center">
                  <FiActivity className="text-xl mb-1" />
                  <span className="text-xs">Generate Report</span>
                </button>
              </div>
            </div>
          </div>
        </main>
            <section>
                {data == 2 && <UsersPage/>}
                {data == 3 && <TransactionsPage/>}
                {data == 4 && <AnalyticsPage/>}
                {data == 5 && <SavingsPlansPage/>}
                {data == 6 && <KYCHubPage/>}
                {data == 7 && <FraudAlertsPage/>}
                {data == 8 && <SupportPage/>}
                {data == 9 && <PayoutsPage/>}
                {data == 10 && <MarketingPage/>}
                {data == 11 && <SystemHealthPage/>}
                {data == 12 && <SettingsPage2/>}

               
            </section>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;