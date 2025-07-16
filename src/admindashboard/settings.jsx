import React, { useState } from 'react';
// 🟩 Feather Icons (from 'react-icons/fi')
import {
  FiUser, FiLock, FiBell, FiCreditCard, FiGlobe,
  FiDatabase, FiUsers, FiEye, FiEyeOff, FiShield,
  FiDownload, FiSliders, FiLogOut, FiActivity,
  FiCode, FiTool, FiDollarSign, FiPlus,
  FiMinus, FiMoon, FiSun,
  FiCalendar, FiClock, FiMail, FiMessageSquare
} from 'react-icons/fi';


// 🟦 Font Awesome Icons (from 'react-icons/fa')
import { FaUniversity } from 'react-icons/fa';


const SettingsPage2 = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [walletSubTab, setWalletSubTab] = useState('currencies');
  const [showOldPass, setShowOldPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);

  // Mock data
  const [user, setUser] = useState({
    name: "Admin User",
    email: "adminsmartsaver.com",
    phone: "+2348123456789",
    twoFactorEnabled: true,
    notifications: {
      email: true,
      sms: false,
      push: true,
      quietHours: { enabled: false, start: "22:00", end: "06:00" }
    },
    language: "en",
    timezone: "Africa/Lagos",
    theme: "light",
    accentColor: "#7C3AED"
  });

  // Team and permissions
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: "Admin User", email: "admin@smartsaver.com", role: "admin", permissions: ["all"] },
    { id: 2, name: "Marketer", email: "marketing@smartsaver.com", role: "editor", permissions: ["campaigns", "analytics"] }
  ]);

  // Currency and wallet
  const [currencies, setCurrencies] = useState([
    { code: "NGN", name: "Naira", active: true, exchangeRate: 1 },
    { code: "USD", name: "US Dollar", active: true, exchangeRate: 1500 }
  ]);

  const [feeSettings, setFeeSettings] = useState({
    withdrawal: { flat: 50, percentage: 1.5, minAmount: 1000 },
    transfer: { flat: 10, percentage: 0.5 }
  });

  const [banks, setBanks] = useState([
    { id: 1, name: "GTBank", fee: 10, active: true },
    { id: 2, name: "Zenith Bank", fee: 15, active: true }
  ]);

  // Billing
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: "visa", last4: "4242", exp: "04/25" }
  ]);

  // Handle input changes
  const handleInputChange = (field, value) => {
    setUser({ ...user, [field]: value });
  };

  // Toggle currency activation
  const toggleCurrency = (code) => {
    setCurrencies(currencies.map(c => 
      c.code === code ? { ...c, active: !c.active } : c
    ));
  };

  return (
    <div className=" sm:p-4 p-3 max-w-7xl mx-auto mt-16">
      {/* Header */}
      <div className="mb-6">
        <h1 className="sm:text-2xl text-md font-bold text-green-600 ">Settings</h1>
        <p className="text-gray-600 text-sm">Manage all system configurations in one place</p>
      </div>

      {/* Main Tabs */}
      <div className="flex overflow-x-auto border-b border-gray-200 mb-6">
        {[
          { id: 'profile', icon: <FiUser size={16} />, label: 'Profile' },
          { id: 'security', icon: <FiLock size={16} />, label: 'Security' },
          { id: 'team', icon: <FiUsers size={16} />, label: 'Team' },
          { id: 'notifications', icon: <FiBell size={16} />, label: 'Notifications' },
          { id: 'wallet', icon: <FiCreditCard size={16} />, label: 'Wallet' },
          { id: 'billing', icon: <FiCreditCard size={16} />, label: 'Billing' },
          { id: 'preferences', icon: <FiGlobe size={16} />, label: 'Preferences' },
          { id: 'integrations', icon: <FiCode size={16} />, label: 'Integrations' },
          { id: 'advanced', icon: <FiTool size={16} />, label: 'Advanced' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center whitespace-nowrap px-4 py-2 text-sm font-medium ${activeTab === tab.id ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {tab.icon} <span className="ml-2">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow p-6">
        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-green-600">
                <FiUser size={24} />
              </div>
              <div>
                <h3 className="font-bold">{user.name}</h3>
                <p className="text-gray-500">{user.email}</p>
                <button className="text-green-600 text-sm mt-1">Change Photo</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={user.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* SECURITY TAB */}
        {activeTab === 'security' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Password</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                  <div className="relative">
                    <input
                      type={showOldPass ? "text" : "password"}
                      placeholder="Enter current password"
                      className="w-full p-2 border border-gray-300 rounded-lg pr-10"
                    />
                    <button
                      onClick={() => setShowOldPass(!showOldPass)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                    >
                      {showOldPass ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <div className="relative">
                    <input
                      type={showNewPass ? "text" : "password"}
                      placeholder="Enter new password"
                      className="w-full p-2 border border-gray-300 rounded-lg pr-10"
                    />
                    <button
                      onClick={() => setShowNewPass(!showNewPass)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                    >
                      {showNewPass ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Minimum 8 characters with a number and symbol</p>
                </div>
              </div>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg mt-4">
                Update Password
              </button>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">Two-Factor Authentication</h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">2FA Status: {user.twoFactorEnabled ? "Enabled" : "Disabled"}</p>
                  <p className="text-sm text-gray-500">
                    {user.twoFactorEnabled ? "Requires code from authenticator app" : "Add an extra layer of security"}
                  </p>
                </div>
                <button 
                  className={`px-4 py-2 rounded-lg ${user.twoFactorEnabled ? 'bg-gray-200 text-gray-800' : 'bg-green-600 text-white'}`}
                  onClick={() => handleInputChange('twoFactorEnabled', !user.twoFactorEnabled)}
                >
                  {user.twoFactorEnabled ? "Disable" : "Enable"}
                </button>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">Login Activity</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <div>
                    <p className="font-medium">Chrome • Windows</p>
                    <p className="text-sm text-gray-500">Lagos, Nigeria • 2 mins ago</p>
                  </div>
                  <button className="text-red-600 text-sm">Log out</button>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">Safari • iPhone</p>
                    <p className="text-sm text-gray-500">New York, USA • 1 day ago</p>
                  </div>
                  <button className="text-red-600 text-sm">Log out</button>
                </div>
              </div>
              <button className="text-green-600 mt-2 flex items-center">
                <FiLogOut className="mr-1" /> Log out of all devices
              </button>
            </div>
          </div>
        )}

        {/* TEAM TAB */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">Team Members</h3>
              <button className="bg-green-600 sm:text-sm text-xs text-white px-4 py-2 rounded-lg flex items-center">
                <FiPlus className="mr-2" /> Invite Member
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Permissions</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {teamMembers.map(member => (
                    <tr key={member.id}>
                      <td className="px-6 py-4">
                        <div className="font-medium">{member.name}</div>
                        <div className="text-gray-500">{member.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <select 
                          value={member.role}
                          onChange={(e) => setTeamMembers(teamMembers.map(m => 
                            m.id === member.id ? {...m, role: e.target.value} : m
                          ))}
                          className="border border-gray-300 rounded-lg p-1 text-sm"
                        >
                          <option value="admin">Admin</option>
                          <option value="editor">Editor</option>
                          <option value="viewer">Viewer</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          multiple
                          value={member.permissions}
                          onChange={(e) => {
                            const options = [...e.target.selectedOptions].map(o => o.value);
                            setTeamMembers(teamMembers.map(m => 
                              m.id === member.id ? {...m, permissions: options} : m
                            ));
                          }}
                          className="border border-gray-300 rounded-lg p-1 text-sm h-20"
                        >
                          <option value="all">All Permissions</option>
                          <option value="campaigns">Manage Campaigns</option>
                          <option value="analytics">View Analytics</option>
                          <option value="users">Manage Users</option>
                          <option value="transactions">View Transactions</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-red-600 text-sm">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">Audit Logs</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="py-2 border-b border-gray-200">
                  <p className="font-medium">Admin User changed campaign CMP-1001</p>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
                <div className="py-2">
                  <p className="font-medium">Marketer exported user data</p>
                  <p className="text-sm text-gray-500">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* NOTIFICATIONS TAB */}
        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Notification Preferences</h3>
            <div className="space-y-4">
              {[
                { id: 'email', label: 'Email Notifications', icon: <FiMail className="mr-2" /> },
                { id: 'sms', label: 'SMS Alerts', icon: <FiMessageSquare className="mr-2" /> },
                { id: 'push', label: 'Push Notifications', icon: <FiBell className="mr-2" /> }
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={user.notifications[item.id]}
                      onChange={() => handleInputChange('notifications', {
                        ...user.notifications,
                        [item.id]: !user.notifications[item.id]
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>
              ))}
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">Do Not Disturb</h3>
              <div className="flex items-center space-x-4">
                <label className="inline-flex items-center">
                  <input 
                    type="checkbox" 
                    checked={user.notifications.quietHours.enabled}
                    onChange={() => handleInputChange('notifications', {
                      ...user.notifications,
                      quietHours: {
                        ...user.notifications.quietHours,
                        enabled: !user.notifications.quietHours.enabled
                      }
                    })}
                    className="rounded text-green-600" 
                  />
                  <span className="ml-2 ">Enable quiet hours</span>
                </label>
                {user.notifications.quietHours.enabled && (
                  <div className="flex flex-wrap gap-3 sm:gap-0 items-center space-x-2">
                    <input
                      type="time"
                      value={user.notifications.quietHours.start}
                      onChange={(e) => handleInputChange('notifications', {
                        ...user.notifications,
                        quietHours: {
                          ...user.notifications.quietHours,
                          start: e.target.value
                        }
                      })}
                      className="ml-2 sm:ml-0 border border-gray-300 rounded-lg p-2"
                    />
                    <span>to</span>
                    <input
                      type="time"
                      value={user.notifications.quietHours.end}
                      onChange={(e) => handleInputChange('notifications', {
                        ...user.notifications,
                        quietHours: {
                          ...user.notifications.quietHours,
                          end: e.target.value
                        }
                      })}
                      className="border border-gray-300 rounded-lg p-2"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* WALLET TAB */}
        {activeTab === 'wallet' && (
          <div>
            {/* Wallet Sub-Tabs */}
            <div className="flex space-x-4 mb-6 border-b border-gray-200">
              {['currencies', 'fees', 'banks', 'limits'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setWalletSubTab(tab)}
                  className={`pb-2 px-1 text-sm font-medium capitalize ${walletSubTab === tab ? 'text-green-600 border-b-2 border-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Currencies Sub-Tab */}
            {walletSubTab === 'currencies' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold ">Supported Currencies</h3>
                  <button className="bg-green-600 text-xs text-white px-3 py-1 rounded sm:text-sm flex items-center">
                    <FiPlus className="mr-1" /> Add Currency
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Currency</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Rate (₦)</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currencies.map((currency) => (
                        <tr key={currency.code} className="border-b border-gray-200">
                          <td className="px-4 py-3">
                            <span className="font-medium">{currency.name}</span>
                            <span className="text-gray-500 ml-2">({currency.code})</span>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="number"
                              value={currency.exchangeRate}
                              onChange={(e) => setCurrencies(currencies.map(c => 
                                c.code === currency.code ? { ...c, exchangeRate: e.target.value } : c
                              ))}
                              className="w-20 p-1 border border-gray-300 rounded"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <label className="inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={currency.active}
                                onChange={() => toggleCurrency(currency.code)}
                                className="sr-only peer"
                              />
                              <div className="relative w-9 h-5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
                            </label>
                          </td>
                          <td className="px-4 py-3">
                            <button className="text-red-600 text-sm">Remove</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Fees Sub-Tab */}
            {walletSubTab === 'fees' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold">Transaction Fees</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Withdrawal Fees */}
                  <div className="border rounded-lg p-4">
                    <h4 className="font-bold mb-4 flex items-center">
                      <FiMinus className="mr-2" /> Withdrawal Fees
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Flat Fee (₦)</label>
                        <input
                          type="number"
                          value={feeSettings.withdrawal.flat}
                          onChange={(e) => setFeeSettings({
                            ...feeSettings,
                            withdrawal: { ...feeSettings.withdrawal, flat: e.target.value }
                          })}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Percentage (%)</label>
                        <input
                          type="number"
                          value={feeSettings.withdrawal.percentage}
                          onChange={(e) => setFeeSettings({
                            ...feeSettings,
                            withdrawal: { ...feeSettings.withdrawal, percentage: e.target.value }
                          })}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Amount (₦)</label>
                        <input
                          type="number"
                          value={feeSettings.withdrawal.minAmount}
                          onChange={(e) => setFeeSettings({
                            ...feeSettings,
                            withdrawal: { ...feeSettings.withdrawal, minAmount: e.target.value }
                          })}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Transfer Fees */}
                  <div className="border rounded-lg p-4">
                    <h4 className="font-bold mb-4 flex items-center">
                      <FiDollarSign className="mr-2" /> Transfer Fees
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Flat Fee (₦)</label>
                        <input
                          type="number"
                          value={feeSettings.transfer.flat}
                          onChange={(e) => setFeeSettings({
                            ...feeSettings,
                            transfer: { ...feeSettings.transfer, flat: e.target.value }
                          })}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Percentage (%)</label>
                        <input
                          type="number"
                          value={feeSettings.transfer.percentage}
                          onChange={(e) => setFeeSettings({
                            ...feeSettings,
                            transfer: { ...feeSettings.transfer, percentage: e.target.value }
                          })}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">Fee Waivers</h4>
                  <div className="flex items-center space-x-4">
                    <label className="inline-flex items-center">
                      <input type="checkbox" className="rounded text-green-600" />
                      <span className="ml-2">Free withdrawals for Premium users</span>
                    </label>
                  </div>
                </div>

                <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
                  Save Fee Settings
                </button>
              </div>
            )}

            {/* Banks Sub-Tab */}
            {walletSubTab === 'banks' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold">Bank Partners</h3>
                  <button className="bg-green-600 text-white px-3 py-1 rounded text-sm flex items-center">
                    <FiPlus className="mr-1" /> Add Bank
                  </button>
                </div>
                <div className="space-y-3">
                  {banks.map((bank) => (
                    <div key={bank.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center">
                        <FiCreditCard  className="mr-3 text-blue-500" />
                        <span>{bank.name}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm">Fee: ₦{bank.fee}</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={bank.active}
                            onChange={() => setBanks(banks.map(b => 
                              b.id === bank.id ? { ...b, active: !b.active } : b
                            ))}
                            className="sr-only peer"
                          />
                          <div className="relative w-9 h-5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Limits Sub-Tab */}
            {walletSubTab === 'limits' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold">Wallet Limits</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-bold mb-4">Daily Limits</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Max Deposit (₦)</label>
                        <input
                          type="number"
                          placeholder="e.g. 500000"
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Max Withdrawal (₦)</label>
                        <input
                          type="number"
                          placeholder="e.g. 200000"
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-bold mb-4">Verification Requirements</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">KYC Threshold (₦)</label>
                        <input
                          type="number"
                          placeholder="e.g. 100000"
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                        <p className="text-xs text-gray-500 mt-1">Require ID verification above this amount</p>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
                  Save Limits
                </button>
              </div>
            )}
          </div>
        )}

        {/* BILLING TAB */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">Billing & Subscription</h3>
              <button className="text-green-600">View Invoices</button>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="font-medium">Pro Plan</p>
                  <p className="text-gray-500 sm:text-sm text-xs">₦25,000/month • Next billing: Jan 30, 2024</p>
                </div>
                <button className="bg-green-600 text sm:text-sm text-xs text-white sm:px-4 px-2 sm:py-2 py-1 rounded-lg">
                  Upgrade Plan
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-sm text-gray-500">Users</p>
                  <p className="font-bold">5/10</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-sm text-gray-500">Storage</p>
                  <p className="font-bold">15GB/50GB</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-sm text-gray-500">API Calls</p>
                  <p className="font-bold">12K/50K</p>
                </div>
              </div>

              <h4 className="font-bold mb-2">Payment Methods</h4>
              <div className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-10 h-6 bg-gray-200 rounded mr-3"></div>
                  <div>
                    <p className="font-medium">Visa •••• 4242</p>
                    <p className="text-sm text-gray-500">Expires 04/2025</p>
                  </div>
                </div>
                <button className="text-red-600 text-sm">Remove</button>
              </div>
              <button className="text-green-600 mt-4 flex items-center">
                <FiPlus className="mr-1" /> Add Payment Method
              </button>
            </div>
          </div>
        )}

        {/* PREFERENCES TAB */}
        {activeTab === 'preferences' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold mb-4">Appearance</h3>
              <div className="flex items-center space-x-4 mb-4">
                <button
                  onClick={() => handleInputChange('theme', 'light')}
                  className={`p-2 border rounded-lg flex items-center ${user.theme === 'light' ? 'border-green-600 bg-purple-50' : 'border-gray-300'}`}
                >
                  <FiSun className="mr-2" /> Light Mode
                </button>
                <button
                  onClick={() => handleInputChange('theme', 'dark')}
                  className={`p-2 border rounded-lg flex items-center ${user.theme === 'dark' ? 'border-green-600 bg-purple-50' : 'border-gray-300'}`}
                >
                  <FiMoon className="mr-2" /> Dark Mode
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Accent Color</label>
                <input
                  type="color"
                  value={user.accentColor}
                  onChange={(e) => handleInputChange('accentColor', e.target.value)}
                  className="w-16 h-10 cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">Language & Region</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                  <select
                    value={user.language}
                    onChange={(e) => handleInputChange('language', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="en">English</option>
                    <option value="fr">French</option>
                    <option value="es">Spanish</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
                  <select
                    value={user.timezone}
                    onChange={(e) => handleInputChange('timezone', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="Africa/Lagos">Lagos (GMT+1)</option>
                    <option value="America/New_York">New York (GMT-5)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date Format</label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg">
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* INTEGRATIONS TAB */}
        {activeTab === 'integrations' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold">API & Integrations</h3>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <FiCode className="mr-2 text-blue-500" />
                    <span className="font-medium">API Keys</span>
                  </div>
                  <button className="bg-green-600 text-white px-3 py-1 rounded text-sm">
                    Generate Key
                  </button>
                </div>
                <div className="mt-3 bg-white p-3 rounded border border-gray-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">Production Key</p>
                      <p className="text-sm text-gray-500">Created 15 Jan 2024</p>
                    </div>
                    <button className="text-red-600 text-sm">Revoke</button>
                  </div>
                  <div className="mt-2 p-2 bg-gray-100 rounded text-sm font-mono overflow-x-auto">
                    sk_live_•••••••••••••••••••••••••
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center">
                    <FiSliders className="mr-2 text-green-500" />
                    <span className="font-medium">Connected Apps</span>
                  </div>
                </div>
                <div className="space-y-3 mt-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-3">
                        <FiActivity />
                      </div>
                      <span>Google Analytics</span>
                    </div>
                    <button className="text-red-600 text-sm">Disconnect</button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-green-600 mr-3">
                        <FiBell />
                      </div>
                      <span>Slack Notifications</span>
                    </div>
                    <button className="text-red-600 text-sm">Disconnect</button>
                  </div>
                </div>
                <button className="text-green-600 mt-3 flex items-center">
                  <FiPlus className="mr-1" /> Connect New App
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ADVANCED TAB */}
        {activeTab === 'advanced' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold mb-4">Data Management</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">Export Data</p>
                      <p className="text-sm text-gray-500">Download all user data in CSV or JSON format</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="bg-white border border-gray-300 px-3 py-1 rounded text-sm">
                        CSV
                      </button>
                      <button className="bg-white border border-gray-300 px-3 py-1 rounded text-sm">
                        JSON
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">Data Retention</p>
                      <p className="text-sm text-gray-500">Automatically delete logs older than:</p>
                    </div>
                    <select className="border border-gray-300 rounded-lg p-2">
                      <option>30 days</option>
                      <option>90 days</option>
                      <option>1 year</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">System Controls</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Maintenance Mode</p>
                    <p className="text-sm text-gray-500">Temporarily disable admin actions</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center">
                      <FiShield className="mr-2 text-red-500" />
                      <span className="font-medium">Danger Zone</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <button className="w-full bg-red-50 text-red-600 px-4 py-2 rounded-lg border border-red-200 hover:bg-red-100">
                      Delete All Test Data
                    </button>
                    <button className="w-full bg-red-50 text-red-600 px-4 py-2 rounded-lg border border-red-200 hover:bg-red-100">
                      Reset All Settings
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage2;