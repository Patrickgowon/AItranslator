import React, { useState } from 'react';
import {
  FiMail,FiSearch ,FiMessageSquare, FiBell, FiUsers, FiPieChart,
  FiGift, FiFilter, FiPlus, FiDownload, FiChevronDown,
  FiEye, FiEdit2, FiClock, FiBarChart2, FiActivity
} from 'react-icons/fi';

const MarketingPage = () => {
  // Sample campaign data
  const [campaigns, setCampaigns] = useState([
    {
      id: "CMP-1001",
      name: "Welcome Bonus Offer",
      type: "email",
      audience: "New Users",
      status: "active",
      sent: 1250,
      opened: 842,
      clicked: 312,
      conversion: "8.2%",
      startDate: "15 Jan 2023",
      endDate: "30 Jan 2023"
    },
    {
      id: "CMP-1002",
      name: "Savings Challenge",
      type: "push",
      audience: "Active Savers",
      status: "completed",
      sent: 3200,
      opened: 2105,
      clicked: 987,
      conversion: "12.5%",
      startDate: "22 Feb 2023",
      endDate: "22 Mar 2023"
    },
    {
      id: "CMP-1003",
      name: "Referral Program",
      type: "sms",
      audience: "All Users",
      status: "draft",
      sent: 0,
      opened: 0,
      clicked: 0,
      conversion: "0%",
      startDate: "-",
      endDate: "-"
    },
    {
      id: "CMP-1004",
      name: "Quarterly Bonus",
      type: "email",
      audience: "Premium Users",
      status: "scheduled",
      sent: 0,
      opened: 0,
      clicked: 0,
      conversion: "0%",
      startDate: "01 Apr 2023",
      endDate: "30 Apr 2023"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [currentCampaign, setCurrentCampaign] = useState(null);
  const campaignsPerPage = 5;

  // Filter campaigns
  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         campaign.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || campaign.type === typeFilter;
    const matchesStatus = statusFilter === "all" || campaign.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Pagination logic
  const indexOfLastCampaign = currentPage * campaignsPerPage;
  const indexOfFirstCampaign = indexOfLastCampaign - campaignsPerPage;
  const currentCampaigns = filteredCampaigns.slice(indexOfFirstCampaign, indexOfLastCampaign);
  const totalPages = Math.ceil(filteredCampaigns.length / campaignsPerPage);

  // Create new campaign
  const createNewCampaign = () => {
    setCurrentCampaign({
      id: "",
      name: "",
      type: "email",
      audience: "",
      status: "draft",
      startDate: "",
      endDate: ""
    });
    setShowCampaignModal(true);
  };

  // Save campaign
  const saveCampaign = () => {
    if (currentCampaign.id) {
      // Update existing campaign
      setCampaigns(campaigns.map(cmp => 
        cmp.id === currentCampaign.id ? currentCampaign : cmp
      ));
    } else {
      // Add new campaign
      const newCampaign = {
        ...currentCampaign,
        id: CMP-`${Math.floor(1000 + Math.random() * 9000)}`,
        sent: 0,
        opened: 0,
        clicked: 0,
        conversion: "0%"
      };
      setCampaigns([...campaigns, newCampaign]);
    }
    setShowCampaignModal(false);
    setCurrentCampaign(null);
  };

  // Get icon for campaign type
  const getCampaignTypeIcon = (type) => {
    switch(type) {
      case "email": return <FiMail className="text-blue-500" />;
      case "sms": return <FiMessageSquare className="text-green-500" />;
      case "push": return <FiBell className="text-purple-500" />;
      default: return <FiMail className="text-blue-500" />;
    }
  };

  return (
    <div className="sm:p-6 p-3 mt-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md font-bold text-green-600 mb-1">Marketing Campaigns</h1>
          <p className="text-gray-600 text-sm">Create and manage customer engagement campaigns</p>
        </div>
        <button 
          onClick={createNewCampaign}
          className="bg-green-600 text-white px-4 py-2 rounded-lg mt-4 md:mt-0 flex items-center"
        >
          <FiPlus className="mr-2" /> New Campaign
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Email Campaigns</p>
              <h3 className="text-2xl font-bold">
                {campaigns.filter(c => c.type === 'email').length}
              </h3>
            </div>
            <div className="text-blue-500 text-2xl">
              <FiMail />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">SMS Campaigns</p>
              <h3 className="text-2xl font-bold">
                {campaigns.filter(c => c.type === 'sms').length}
              </h3>
            </div>
            <div className="text-green-500 text-2xl">
              <FiMessageSquare />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-purple-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Push Notifications</p>
              <h3 className="text-2xl font-bold">
                {campaigns.filter(c => c.type === 'push').length}
              </h3>
            </div>
            <div className="text-purple-500 text-2xl">
              <FiBell />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-yellow-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Campaigns</p>
              <h3 className="text-2xl font-bold">
                {campaigns.filter(c => c.status === 'active').length}
              </h3>
            </div>
            <div className="text-yellow-500 text-2xl">
              <FiActivity />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search campaigns by name or ID..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex text-sm flex-wrap gap-3 sm:gap-0 items-center space-x-2">
            <div className="ml-2 sm:ml-0 flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="push">Push</option>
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
                <option value="draft">Draft</option>
                <option value="scheduled">Scheduled</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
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

      {/* Campaigns Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Audience</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentCampaigns.length > 0 ? (
                currentCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                      <div className="text-sm text-gray-500">{campaign.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="mr-2">
                          {getCampaignTypeIcon(campaign.type)}
                        </div>
                        <span className="capitalize">{campaign.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{campaign.audience}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span>Sent:</span>
                          <span className="font-medium">{campaign.sent}</span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span>Opened:</span>
                          <span className="font-medium">{campaign.opened} ({campaign.opened > 0 ? Math.round((campaign.opened / campaign.sent) * 100) : 0}%)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Converted:</span>
                          <span className="font-medium">{campaign.conversion}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {campaign.startDate} to {campaign.endDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        campaign.status === 'draft' 
                          ? 'bg-gray-100 text-gray-800' 
                          : campaign.status === 'scheduled'
                            ? 'bg-blue-100 text-blue-800'
                            : campaign.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-purple-100 text-purple-800'
                      }`}>
                        {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => {
                            setCurrentCampaign(campaign);
                            setShowCampaignModal(true);
                          }}
                          className="text-purple-600 hover:text-purple-900"
                        >
                          <FiEdit2 />
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          <FiEye />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
                    No marketing campaigns found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredCampaigns.length > campaignsPerPage && (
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
                  Showing <span className="font-medium">{indexOfFirstCampaign + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(indexOfLastCampaign, filteredCampaigns.length)}
                  </span> of{' '}
                  <span className="font-medium">{filteredCampaigns.length}</span> campaigns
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

      {/* Marketing Tools Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Promo Codes */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-4 flex items-center">
            <FiGift className="text-purple-600 mr-2" />
            Promo Code Generator
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Code Type</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>Percentage Discount</option>
                <option>Fixed Amount</option>
                <option>Free Shipping</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
              <input 
                type="text" 
                placeholder="e.g. 10% or ₦5000" 
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg w-full">
              Generate Promo Code
            </button>
          </div>
        </div>

        {/* Audience Segmentation */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-4 flex items-center">
            <FiUsers className="text-blue-600 mr-2" />
            Audience Segments
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">New Users</p>
                <p className="text-sm text-gray-500">Signed up in last 7 days</p>
              </div>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">1,248 users</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Inactive Users</p>
                <p className="text-sm text-gray-500">No activity in 30 days</p>
              </div>
              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">892 users</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Premium Users</p>
                <p className="text-sm text-gray-500">Savings over ₦500,000</p>
              </div>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">453 users</span>
            </div>
            <button className="text-purple-600 hover:text-purple-800 text-sm font-medium flex items-center mt-2">
              <FiPlus className="mr-1" /> Create New Segment
            </button>
          </div>
        </div>

        {/* Campaign Analytics */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-4 flex items-center">
            <FiBarChart2 className="text-green-600 mr-2" />
            Campaign Analytics
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Avg. Open Rate</p>
                <p className="text-2xl font-bold">24.7%</p>
              </div>
              <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                +2.1% from last month
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Avg. Click Rate</p>
                <p className="text-2xl font-bold">8.3%</p>
              </div>
              <div className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs">
                -0.5% from last month
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Conversion Rate</p>
                <p className="text-2xl font-bold">3.2%</p>
              </div>
              <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                +1.4% from last month
              </div>
            </div>
            <button className="text-purple-600 hover:text-purple-800 text-sm font-medium flex items-center">
              <FiActivity className="mr-1" /> View Detailed Reports
            </button>
          </div>
        </div>
      </div>

      {/* Campaign Modal */}
      {showCampaignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-purple-600">
                  {currentCampaign.id ? "Edit Campaign" : "Create New Campaign"}
                </h3>
                <button 
                  onClick={() => {
                    setShowCampaignModal(false);
                    setCurrentCampaign(null);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Name</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    value={currentCampaign.name}
                    onChange={(e) => setCurrentCampaign({...currentCampaign, name: e.target.value})}
                    placeholder="e.g. Summer Savings Promotion"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Type</label>
                  <select
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    value={currentCampaign.type}
                    onChange={(e) => setCurrentCampaign({...currentCampaign, type: e.target.value})}
                  >
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push Notification</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                  <select
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    value={currentCampaign.audience}
                    onChange={(e) => setCurrentCampaign({...currentCampaign, audience: e.target.value})}
                  >
                    <option value="">Select Audience</option>
                    <option value="All Users">All Users</option>
                    <option value="New Users">New Users (last 7 days)</option>
                    <option value="Active Savers">Active Savers</option>
                    <option value="Inactive Users">Inactive Users (30+ days)</option>
                    <option value="Premium Users">Premium Users</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Status</label>
                  <select
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    value={currentCampaign.status}
                    onChange={(e) => setCurrentCampaign({...currentCampaign, status: e.target.value})}
                  >
                    <option value="draft">Draft</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="active">Active</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    value={currentCampaign.startDate}
                    onChange={(e) => setCurrentCampaign({...currentCampaign, startDate: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    value={currentCampaign.endDate}
                    onChange={(e) => setCurrentCampaign({...currentCampaign, endDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-bold mb-3">Campaign Content</h4>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 mb-3"
                  rows="6"
                  placeholder="Enter your campaign message here..."
                ></textarea>
                <div className="flex justify-between">
                  <button className="text-gray-500 hover:text-gray-700">
                    <FiPaperclip /> Attach Media
                  </button>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setShowCampaignModal(false);
                        setCurrentCampaign(null);
                      }}
                      className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveCampaign}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg"
                    >
                      {currentCampaign.id ? "Update Campaign" : "Create Campaign"}
                    </button>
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

export default MarketingPage;