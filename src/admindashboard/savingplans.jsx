import React, { useState } from 'react';
import {
  FiSearch, FiFilter, FiPlus, FiEdit2, FiPause, FiPlay, FiArchive,
  FiUsers, FiPercent, FiClock, FiDollarSign, FiDownload
} from 'react-icons/fi';
import { FiChevronDown } from "react-icons/fi";


const SavingsPlansPage = () => {
  // Sample savings plans data
  const [plans, setPlans] = useState([
    {
      id: "SP-1001",
      name: "Daily Mili",
      type: "Recurring",
      duration: "30 days",
      interest: "5%",
      minAmount: "₦1,000",
      currentUsers: "3,421",
      status: "active",
      createdAt: "15 Jan 2023"
    },
    {
      id: "SP-1002",
      name: "Target Savings",
      type: "Goal-based",
      duration: "Flexible",
      interest: "7%",
      minAmount: "₦5,000",
      currentUsers: "2,843",
      status: "active",
      createdAt: "22 Feb 2023"
    },
    {
      id: "SP-1003",
      name: "Fixed Savings",
      type: "Term Deposit",
      duration: "90 days",
      interest: "9%",
      minAmount: "₦10,000",
      currentUsers: "1,927",
      status: "paused",
      createdAt: "05 Mar 2023"
    },
    {
      id: "SP-1004",
      name: "Group Savings",
      type: "Collaborative",
      duration: "Flexible",
      interest: "6%",
      minAmount: "₦2,000",
      currentUsers: "1,230",
      status: "archived",
      createdAt: "18 Apr 2023"
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPlan, setCurrentPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Filter plans
  const filteredPlans = plans.filter(plan => {
    const matchesSearch = plan.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         plan.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || plan.status === statusFilter;
    const matchesType = typeFilter === "all" || plan.type.toLowerCase().includes(typeFilter);
    return matchesSearch && matchesStatus && matchesType;
  });

  // Handle plan status change
  const changePlanStatus = (planId, newStatus) => {
    setPlans(plans.map(plan => 
      plan.id === planId ? { ...plan, status: newStatus } : plan
    ));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (currentPlan) {
        // Update existing plan
        setPlans(plans.map(plan => 
          plan.id === currentPlan.id ? { ...plan, ...currentPlan } : plan
        ));
      } else {
        // Add new plan
        const newPlan = {
          ...currentPlan,
          id: SP-`${Math.floor(1000 + Math.random() * 9000)}`,
          currentUsers: "0",
          createdAt: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
          status: "active"
        };
        setPlans([...plans, newPlan]);
      }
      setIsLoading(false);
      setIsModalOpen(false);
      setCurrentPlan(null);
    }, 1500);
  };

  // Open edit modal
  const openEditModal = (plan) => {
    setCurrentPlan(plan);
    setIsModalOpen(true);
  };

  // Open create modal
  const openCreateModal = () => {
    setCurrentPlan({
      name: "",
      type: "Recurring",
      duration: "",
      interest: "",
      minAmount: "",
    });
    setIsModalOpen(true);
  };

  return (
    <div className="sm:p-6 px-3 mt-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md font-bold text-green-600 mb-1">Savings Plans</h1>
          <p className="text-gray-600 text-sm">Manage all savings products offered on SaveMili</p>
        </div>
        <button 
          onClick={openCreateModal}
          className="bg-green-600 text-white sm:px-4 sm:py-2 px-3 py-1 rounded-lg mt-4 md:mt-0 flex items-center"
        >
          <FiPlus className="mr-2" /> Create Plan
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search plans by name or ID..."
              className="pl-10 pr-4 sm:py-2 py-1 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center text-sm flex-wrap space-x-2">
            <div className="flex items-center mb-3 ml-2 sm:ml-0 border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="archived">Archived</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2" />
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="recurring">Recurring</option>
                <option value="goal-based">Goal-based</option>
                <option value="term deposit">Term Deposit</option>
                <option value="collaborative">Collaborative</option>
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

      {/* Plans Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Min Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Users</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPlans.length > 0 ? (
                filteredPlans.map((plan) => (
                  <tr key={plan.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {plan.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{plan.name}</div>
                      <div className="text-sm text-gray-500">Created: {plan.createdAt}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        plan.type === 'Recurring' 
                          ? 'bg-purple-100 text-purple-800' 
                          : plan.type === 'Goal-based'
                            ? 'bg-blue-100 text-blue-800'
                            : plan.type === 'Term Deposit'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {plan.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {plan.duration}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {plan.interest}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {plan.minAmount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {plan.currentUsers}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        plan.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : plan.status === 'paused'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                      }`}>
                        {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button 
                          className="text-purple-600 hover:text-purple-900"
                          onClick={() => openEditModal(plan)}
                        >
                          <FiEdit2 />
                        </button>
                        {plan.status === 'active' ? (
                          <button 
                            className="text-yellow-600 hover:text-yellow-900"
                            onClick={() => changePlanStatus(plan.id, 'paused')}
                          >
                            <FiPause />
                          </button>
                        ) : (
                          <button 
                            className="text-green-600 hover:text-green-900"
                            onClick={() => changePlanStatus(plan.id, 'active')}
                          >
                            <FiPlay />
                          </button>
                        )}
                        <button 
                          className="text-gray-600 hover:text-gray-900"
                          onClick={() => changePlanStatus(plan.id, 'archived')}
                        >
                          <FiArchive />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="px-6 py-4 text-center text-sm text-gray-500">
                    No savings plans found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Plan Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="sm:text-xl font-bold text-green-600 text-md">
                  {currentPlan?.id ? Edit `${currentPlan.name}` : "Create New Savings Plan"}
                </h3>
                <button 
                  onClick={() => {
                    setIsModalOpen(false);
                    setCurrentPlan(null);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Plan Name</label>
                    <input
                      type="text"
                      className="py-1 sm:py-0 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none focus:border-green-500"
                      value={currentPlan?.name || ""}
                      onChange={(e) => setCurrentPlan({...currentPlan, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Plan Type</label>
                    <select
                      className="py-1 sm:py-0 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                      value={currentPlan?.type || ""}
                      onChange={(e) => setCurrentPlan({...currentPlan, type: e.target.value})}
                      required
                    >
                      <option value="Recurring">Recurring</option>
                      <option value="Goal-based">Goal-based</option>
                      <option value="Term Deposit">Term Deposit</option>
                      <option value="Collaborative">Collaborative</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                    <input
                      type="text"
                      className="w-full p-3 border py-1 sm:py-0 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                      value={currentPlan?.duration || ""}
                      onChange={(e) => setCurrentPlan({...currentPlan, duration: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate</label>
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full p-3 border py-1 sm:py-0 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 pl-10 outline-none"
                        value={currentPlan?.interest || ""}
                        onChange={(e) => setCurrentPlan({...currentPlan, interest: e.target.value})}
                        required
                      />
                      <FiPercent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Amount</label>
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full p-3 border py-1 sm:py-0 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 pl-10 outline-none"
                        value={currentPlan?.minAmount || ""}
                        onChange={(e) => setCurrentPlan({...currentPlan, minAmount: e.target.value})}
                        required
                      />
                      <FiDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                  {currentPlan?.id && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                        value={currentPlan?.status || "active"}
                        onChange={(e) => setCurrentPlan({...currentPlan, status: e.target.value})}
                      >
                        <option value="active">Active</option>
                        <option value="paused">Paused</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      setCurrentPlan(null);
                    }}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-green-600 py-1 sm:py-0 text-white px-4  rounded-lg flex items-center disabled:opacity-70"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      <>
                        {currentPlan?.id ? "Update Plan" : "Create Plan"}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavingsPlansPage;