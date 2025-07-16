import React, { useState } from 'react';

import {
    FiAlertTriangle, FiSearch, FiFilter, FiLock, FiUserX, FiUserCheck,
    FiFlag, FiClock, FiActivity, FiChevronDown, FiEye, FiRefreshCw,
    FiBarChart2, FiArchive, FiDownload, FiCheckCircle, FiAlertCircle, // ✅ Add these
    FiChevronLeft, FiChevronRight, FiPaperclip // ✅ Add these also used below
  } from "react-icons/fi";
  





const FraudAlertsPage = () => {
  // Sample fraud alert data
  const [alerts, setAlerts] = useState([
    {
      id: "FRAUD-1001",
      type: "transaction",
      title: "Unusual Large Withdrawal",
      user: "Tunde Adeleke (USER-4821)",
      amount: "₦1,200,000",
      timestamp: "2 mins ago",
      riskScore: 92,
      status: "new",
      details: {
        location: "Lagos, Nigeria",
        device: "iPhone 13 (iOS 15.4)",
        ip: "197.210.76.45",
        pattern: "500% above user's 30-day average"
      }
    },
    {
      id: "FRAUD-1002",
      type: "login",
      title: "Suspicious Login Attempt",
      user: "Chioma Okafor (USER-3912)",
      timestamp: "15 mins ago",
      riskScore: 87,
      status: "investigating",
      details: {
        location: "Beijing, China",
        device: "Huawei P40 (Android 10)",
        ip: "203.179.25.61",
        pattern: "Unusual geography for this user"
      }
    },
    {
      id: "FRAUD-1003",
      type: "account",
      title: "Rapid Profile Changes",
      user: "Emeka Nwankwo (USER-7539)",
      timestamp: "1 hour ago",
      riskScore: 78,
      status: "resolved",
      details: {
        changes: ["Email", "Phone", "Password"],
        timeframe: "3 changes in 5 minutes",
        device: "Windows Chrome Browser"
      }
    },
    {
      id: "FRAUD-1004",
      type: "transaction",
      title: "Duplicate Transaction Attempt",
      user: "Amina Mohammed (USER-6248)",
      amount: "₦750,000",
      timestamp: "3 hours ago",
      riskScore: 85,
      status: "confirmed",
      details: {
        location: "Lagos, Nigeria",
        device: "Samsung Galaxy S21 (Android 12)",
        attempts: "3 identical attempts in 2 minutes"
      }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("new");
  const [riskFilter, setRiskFilter] = useState("high");
  const [currentAlert, setCurrentAlert] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const alertsPerPage = 5;

  // Filter alerts
  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         alert.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || alert.type === typeFilter;
    const matchesStatus = statusFilter === "all" || alert.status === statusFilter;
    const matchesRisk = 
      (riskFilter === "high" && alert.riskScore >= 80) ||
      (riskFilter === "medium" && alert.riskScore >= 60 && alert.riskScore < 80) ||
      (riskFilter === "low" && alert.riskScore < 60) ||
      riskFilter === "all";
    return matchesSearch && matchesType && matchesStatus && matchesRisk;
  });

  // Pagination logic
  const indexOfLastAlert = currentPage * alertsPerPage;
  const indexOfFirstAlert = indexOfLastAlert - alertsPerPage;
  const currentAlerts = filteredAlerts.slice(indexOfFirstAlert, indexOfLastAlert);
  const totalPages = Math.ceil(filteredAlerts.length / alertsPerPage);

  // Change alert status
  const changeAlertStatus = (alertId, newStatus) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: newStatus } : alert
    ));
  };

  // Take action on user account
  const takeAction = (alertId, action) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { 
        ...alert, 
        status: action === "ignore" ? "resolved" : "investigating",
        actionTaken: action 
      } : alert
    ));
    // In a real app, you would call an API to perform the action
    console.log(`Taking action ${action} on alert ${alertId}`);
  };

  // Refresh alerts (simulate new alerts coming in)
  const refreshAlerts = () => {
    const newAlert = {
      id: FRAUD-`${Math.floor(1000 + Math.random() * 9000)}`,
      type: ["transaction", "login", "account"][Math.floor(Math.random() * 3)],
      title: [
        "Unusual Transaction Pattern",
        "Login from New Device",
        "Multiple Failed Login Attempts",
        "Account Details Changed"
      ][Math.floor(Math.random() * 4)],
      user: `User#${Math.floor(1000 + Math.random() * 9000)}`,
      amount: Math.random() > 0.5 ? `₦${Math.floor(100000 + Math.random() * 9000000).toLocaleString()}` : undefined,
      timestamp: "Just now",
      riskScore: Math.floor(60 + Math.random() * 40),
      status: "new",
      details: {
        location: "Lagos, Nigeria",
        device: ["iPhone", "Android", "Windows Chrome"][Math.floor(Math.random() * 3)],
        ip: `197.210.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
      }
    };
    setAlerts([newAlert, ...alerts]);
  };

  return (
    <div className="p-6 mt-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md font-bold text-red-600 mb-1">Fraud Detection</h1>
          <p className="text-gray-600 text-sm">Monitor and respond to suspicious activities in real-time</p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <button 
            onClick={refreshAlerts}
            className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg flex items-center mr-2"
          >
            <FiRefreshCw className="mr-2" /> Refresh
          </button>
          <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
            {alerts.filter(a => a.status === 'new').length} New Alerts
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-red-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">High Risk Alerts</p>
              <h3 className="text-2xl font-bold">
                {alerts.filter(a => a.riskScore >= 80).length}
              </h3>
            </div>
            <div className="text-red-500 text-2xl">
              <FiAlertTriangle />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-yellow-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Medium Risk</p>
              <h3 className="text-2xl font-bold">
                {alerts.filter(a => a.riskScore >= 60 && a.riskScore < 80).length}
              </h3>
            </div>
            <div className="text-yellow-500 text-2xl">
              <FiAlertCircle />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Investigating</p>
              <h3 className="text-2xl font-bold">
                {alerts.filter(a => a.status === 'investigating').length}
              </h3>
            </div>
            <div className="text-blue-500 text-2xl">
              <FiActivity />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Resolved Today</p>
              <h3 className="text-2xl font-bold">
                {alerts.filter(a => a.status === 'resolved').length}
              </h3>
            </div>
            <div className="text-green-500 text-2xl">
              <FiCheckCircle />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
        <div className="flex  flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search alerts by user or description..."
              className="pl-10 pr-4 sm:py-2 py-1 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex text-sm flex-wrap gap-3 sm:gap-0 items-center space-x-2">
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="transaction">Transactions</option>
                <option value="login">Logins</option>
                <option value="account">Account Changes</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2" />
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="new">New</option>
                <option value="investigating">Investigating</option>
                <option value="confirmed">Confirmed</option>
                <option value="resolved">Resolved</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2" />
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
              >
                <option value="high">High Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="low">Low Risk</option>
                <option value="all">All Risks</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2" />
            </div>
            <button className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg flex items-center">
              <FiDownload className="mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Alerts Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alert</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Score</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentAlerts.length > 0 ? (
                currentAlerts.map((alert) => (
                  <tr 
                    key={alert.id} 
                    className={`hover:bg-gray-50 ${
                      alert.status === 'new' ? 'bg-red-50' : 
                      alert.status === 'investigating' ? 'bg-blue-50' : ''
                    }`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                          alert.riskScore >= 80 ? 'bg-red-100 text-red-600' :
                          alert.riskScore >= 60 ? 'bg-yellow-100 text-yellow-600' :
                          'bg-blue-100 text-blue-600'
                        }`}>
                          <FiAlertTriangle />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{alert.title}</div>
                          <div className="text-sm text-gray-500 capitalize">{alert.type}</div>
                          {alert.amount && (
                            <div className="text-sm font-medium text-gray-900">{alert.amount}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {alert.user}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className={`h-2 rounded-full ${
                              alert.riskScore >= 80 ? 'bg-red-500' :
                              alert.riskScore >= 60 ? 'bg-yellow-500' :
                              'bg-blue-500'
                            }`}
                            style={{ width: `${alert.riskScore}% `}}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{alert.riskScore}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {alert.timestamp}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        alert.status === 'new' 
                          ? 'bg-red-100 text-red-800' 
                          : alert.status === 'investigating'
                            ? 'bg-blue-100 text-blue-800'
                            : alert.status === 'confirmed'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-gray-100 text-gray-800'
                      }`}>
                        {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setCurrentAlert(alert)}
                          className="text-purple-600 hover:text-purple-900"
                        >
                          <FiEye />
                        </button>
                        {alert.status === 'new' && (
                          <>
                            <button
                              onClick={() => takeAction(alert.id, "freeze")}
                              className="text-red-600 hover:text-red-900"
                              title="Freeze Account"
                            >
                              <FiLock />
                            </button>
                            <button
                              onClick={() => takeAction(alert.id, "require2fa")}
                              className="text-blue-600 hover:text-blue-900"
                              title="Require 2FA"
                            >
                              <FiUserCheck />
                            </button>
                            <button
                              onClick={() => takeAction(alert.id, "ignore")}
                              className="text-gray-600 hover:text-gray-900"
                              title="Mark as Safe"
                            >
                              <FiUserX />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                    No fraud alerts found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredAlerts.length > alertsPerPage && (
          <div className="bg-gray-50 px-6 py-3 flex items-center justify-between border-t border-gray-200">
            <div className="flex-1 flex justify-between sm:hidden">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Previous
              </button>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">{indexOfFirstAlert + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(indexOfLastAlert, filteredAlerts.length)}
                  </span> of{' '}
                  <span className="font-medium">{filteredAlerts.length}</span> alerts
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                  >
                    <span className="sr-only">Previous</span>
                    <FiChevronLeft className="h-5 w-5" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        currentPage === page
                          ? 'z-10 bg-purple-50 border-purple-500 text-purple-600'
                          : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                  >
                    <span className="sr-only">Next</span>
                    <FiChevronRight className="h-5 w-5" />
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Alert Detail Modal */}
      {currentAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-red-600 mb-1">
                    {currentAlert.title}
                  </h3>
                  <p className="text-gray-600">Alert ID: {currentAlert.id}</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => changeAlertStatus(currentAlert.id, 
                      currentAlert.status === 'resolved' ? 'new' : 'resolved')}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      currentAlert.status === 'resolved' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {currentAlert.status === 'resolved' ? 'Reopen' : 'Mark Resolved'}
                  </button>
                  <button 
                    onClick={() => setCurrentAlert(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Alert Info */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-3">Alert Details</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">User</p>
                        <p className="font-medium">{currentAlert.user}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Type</p>
                        <p className="font-medium capitalize">{currentAlert.type}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Detected</p>
                        <p className="font-medium">{currentAlert.timestamp}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Status</p>
                        <div className="flex items-center">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            currentAlert.status === 'new' 
                              ? 'bg-red-100 text-red-800' 
                              : currentAlert.status === 'investigating'
                                ? 'bg-blue-100 text-blue-800'
                                : currentAlert.status === 'confirmed'
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-gray-100 text-gray-800'
                          }`}>
                            {currentAlert.status.charAt(0).toUpperCase() + currentAlert.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      {currentAlert.amount && (
                        <div>
                          <p className="text-sm text-gray-500">Amount</p>
                          <p className="font-medium">{currentAlert.amount}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-3">Risk Analysis</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Risk Score</p>
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${
                                currentAlert.riskScore >= 80 ? 'bg-red-500' :
                                currentAlert.riskScore >= 60 ? 'bg-yellow-500' :
                                'bg-blue-500'
                              }`}
                              style={`{ width: ${currentAlert.riskScore}% }`}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{currentAlert.riskScore}/100</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {currentAlert.riskScore >= 80 ? 'High Risk' :
                           currentAlert.riskScore >= 60 ? 'Medium Risk' : 'Low Risk'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">ML Insights</p>
                        <p className="text-sm">
                          {currentAlert.details.pattern || "Unusual behavior pattern detected"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-3">Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => takeAction(currentAlert.id, "freeze")}
                        className="bg-red-100 text-red-800 p-2 rounded text-sm flex items-center justify-center"
                      >
                        <FiLock className="mr-1" /> Freeze
                      </button>
                      <button 
                        onClick={() => takeAction(currentAlert.id, "require2fa")}
                        className="bg-blue-100 text-blue-800 p-2 rounded text-sm flex items-center justify-center"
                      >
                        <FiUserCheck className="mr-1" /> Require 2FA
                      </button>
                      <button 
                        onClick={() => takeAction(currentAlert.id, "flag")}
                        className="bg-yellow-100 text-yellow-800 p-2 rounded text-sm flex items-center justify-center"
                      >
                        <FiFlag className="mr-1" /> Flag User
                      </button>
                      <button 
                        onClick={() => takeAction(currentAlert.id, "ignore")}
                        className="bg-gray-100 text-gray-800 p-2 rounded text-sm flex items-center justify-center"
                      >
                        <FiUserX className="mr-1" /> Mark Safe
                      </button>
                    </div>
                  </div>
                </div>

                {/* Investigation Panel */}
                <div className="lg:col-span-2">
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h4 className="font-bold mb-3">Activity Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-medium">{currentAlert.details.location || "Unknown"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">IP Address</p>
                        <p className="font-medium">{currentAlert.details.ip || "Unknown"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Device</p>
                        <p className="font-medium">{currentAlert.details.device || "Unknown"}</p>
                      </div>
                      {currentAlert.type === "account" && (
                        <div>
                          <p className="text-sm text-gray-500">Changes Made</p>
                          <p className="font-medium">
                            {currentAlert.details.changes?.join(", ") || "Multiple changes"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-3">Investigation Notes</h4>
                    <textarea
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 mb-3"
                      rows="4"
                      placeholder="Add your investigation notes here..."
                    />
                    <div className="flex justify-between">
                      <div className="flex space-x-2">
                        <button className="text-gray-500 hover:text-gray-700">
                          <FiPaperclip />
                        </button>
                        <button className="text-gray-500 hover:text-gray-700">
                          <FiBarChart2 />
                        </button>
                      </div>
                      <button className="bg-purple-600 text-white px-4 py-2 rounded-lg">
                        Save Notes
                      </button>
                    </div>
                  </div>

                  {/* Audit Log (would come from API in real app) */}
                  <div className="bg-gray-50 p-4 rounded-lg mt-4">
                    <h4 className="font-bold mb-3">Audit Log</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start">
                        <div className="bg-purple-100 text-purple-600 p-1 rounded-full mr-3 mt-0.5">
                          <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                        </div>
                        <div>
                          <p>
                            <span className="font-medium">System</span> detected suspicious activity
                          </p>
                          <p className="text-xs text-gray-500">{currentAlert.timestamp}</p>
                        </div>
                      </div>
                      {currentAlert.actionTaken && (
                        <div className="flex items-start">
                          <div className="bg-blue-100 text-blue-600 p-1 rounded-full mr-3 mt-0.5">
                            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                          </div>
                          <div>
                            <p>
                              <span className="font-medium">Admin</span> {currentAlert.actionTaken} account
                            </p>
                            <p className="text-xs text-gray-500">Just now</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FraudAlertsPage;