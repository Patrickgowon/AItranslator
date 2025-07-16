import React, { useState } from 'react';
import{Link} from 'react-router-dom';
import { FiLock, FiShield, FiSmartphone, FiUser, FiEye, FiEyeOff, FiLogOut, FiChevronRight } from 'react-icons/fi';
import Userdashheader from '../component/userdashheader';

const SecurityPage = () => {
  const [activeTab, setActiveTab] = useState('authentication');
  const [showPassword, setShowPassword] = useState(false);
  const [devices, setDevices] = useState([
    { id: 1, name: "iPhone 13 Pro", os: "iOS", lastActive: "2 hours ago", current: true },
    { id: 2, name: "Samsung Galaxy S21", os: "Android", lastActive: "5 days ago", current: false },
    { id: 3, name: "Chrome on Windows", os: "Windows", lastActive: "3 weeks ago", current: false }
  ]);

  // Security features data
  const securityFeatures = [
    { 
      icon: <FiLock className="text-purple-600" />, 
      title: "Change Password", 
      description: "Update your login password regularly",
      action: "Update Now"
    },
    { 
      icon: <FiShield className="text-green-600" />, 
      title: "Two-Factor Authentication", 
      description: "Add extra security with SMS/App verification",
      action: "Enable 2FA",
      enabled: true
    },
    { 
      icon: <FiUser className="text-blue-600" />, 
      title: "BVN Verification", 
      description: "Verified • Linked to Access Bank (••••1234)",
      action: "View Details",
      enabled: true
    }
  ];

  return (
    <div className='mt-16 dark:bg-gray-900 dark:text-white'>
      <div className='absolute left-0'>
        <Userdashheader />
        </div>
        <div className=" mx-auto p-3">
       
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Security Center</h1>
        <p className="text-gray-600">Protect your account and transactions</p>
      </div>

      {/* Security Status Card */}
      <div className="bg-gradient-to-r bg-green-600 dark:bg-gray-800 dark:text-white text-white p-5 rounded-sm shadow-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-200 mb-1">Security Status</p>
            <h2 className="text-xl font-bold">High Protection</h2>
            <p className="text-purple-100 text-sm mt-1">All critical security features active</p>
          </div>
          <div className="dark:bg-gray-900 dark:text-white bg-white bg-opacity-20 p-3 rounded-full">
            <FiShield className="text-2xl" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button className="dark:bg-gray-800 dark:text-white bg-white border border-gray-200 p-3 rounded-lg flex items-center space-x-2">
          <FiLock className="text-red-600" />
          <span>Change Password</span>
        </button>
        <button className="bg-white dark:bg-gray-800 dark:text-white border border-gray-200 p-3 rounded-lg flex items-center space-x-2">
          <FiSmartphone className="text-blue-600" />
          <span>Device Management</span>
        </button>
      </div>

      {/* Security Features List */}
      <div className="space-y-3 mb-8">
        {securityFeatures.map((feature, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 dark:text-white p-4 rounded-xl shadow-sm flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-50 dark:bg-gray-900 dark:text-white rounded-full">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-medium">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
            </div>
            <button className={`text-sm px-3 py-1 rounded-lg ${
              feature.enabled ? 'bg-purple-100 dark:bg-gray-900 dark:text-white text-purple-600' : 'bg-gray-100 dark:bg-gray-900 dark:text-white text-gray-600'
            }`}>
              <button><Link to={'/changpassword'}>{feature.action}</Link></button>
            </button>
          </div>
        ))}
      </div>

      {/* Device Management */}
      <div className="bg-white dark:bg-gray-800 dark:text-white p-5 rounded-xl shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Active Devices</h2>
          <button className="text-yellow-600 text-sm">View All</button>
        </div>
        
        <div className="space-y-4">
          {devices.map(device => (
            <div key={device.id} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:bg-gray-900 dark:text-white rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  device.current ? 'bg-green-100 dark:bg-gray-900 dark:text-white text-green-600' : 'bg-gray-100 dark:bg-gray-900 dark:text-white text-gray-600'
                }`}>
                  <FiSmartphone />
                </div>
                <div>
                  <h3 className="font-medium">{device.name}</h3>
                  <p className="text-sm text-gray-500">{device.os} • {device.lastActive}</p>
                </div>
              </div>
              {device.current ? (
                <span className="text-xs bg-green-100 dark:bg-gray-900 dark:text-white text-green-800 px-2 py-1 rounded">Current Device</span>
              ) : (
                <button className="text-red-600 text-sm flex items-center">
                  <span>Logout</span>
                  <FiChevronRight className="ml-1" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Advanced Security */}
      <div className="bg-white dark:bg-gray-800 dark:text-white p-5 rounded-xl shadow-sm">
        <h2 className="font-bold text-lg mb-4">Advanced Security</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FiEye className="text-gray-600" />
              <div>
                <h3 className="font-medium">Login Alerts</h3>
                <p className="text-sm text-gray-500">Get notified of new logins</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 dark:bg-gray-900 dark:text-white peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FiLogOut className="text-gray-600" />
              <div>
                <h3 className="font-medium">Auto-Logout</h3>
                <p className="text-sm text-gray-500">Logout after 15 minutes of inactivity</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 dark:bg-gray-900 dark:text-white peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button className="w-full bg-red-50 dark:bg-gray-900 dark:text-white text-red-600 py-2.5 rounded-lg font-medium">
              Deactivate Account
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default SecurityPage;