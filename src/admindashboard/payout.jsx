import React, { useState } from 'react';
import {
  FiDollarSign,FiEye, FiSearch, FiFilter, FiCheck, FiX, FiRefreshCw,
  FiDownload, FiChevronDown, FiClock, FiAlertCircle, FiUser,
  FiCreditCard, FiSend, FiDatabase, FiSliders
} from 'react-icons/fi';



const PayoutsPage = () => {
  // Sample payout data
  const [payouts, setPayouts] = useState([
    {
      id: "PY-1001",
      user: "patrick Gowon",
      userId: "USER-4821",
      amount: "₦150,000",
      bank: "Guaranty Trust Bank",
      account: "0123456789",
      date: "15 Jan 2023, 10:30 AM",
      status: "pending",
      fee: "₦50",
      netAmount: "₦149,950",
      reference: "PYREF789012"
    },
    {
      id: "PY-1002",
      user: "Godwin Mangai",
      userId: "USER-3912",
      amount: "₦75,000",
      bank: "Zenith Bank",
      account: "9876543210",
      date: "22 Feb 2023, 02:15 PM",
      status: "processing",
      fee: "₦50",
      netAmount: "₦74,950",
      reference: "PYREF345678"
    },
    {
      id: "PY-1003",
      user: "Emeka Nwankwo",
      userId: "USER-7539",
      amount: "₦200,000",
      bank: "Access Bank",
      account: "4567890123",
      date: "05 Mar 2023, 09:45 AM",
      status: "completed",
      fee: "₦50",
      netAmount: "₦199,950",
      reference: "PYREF901234"
    },
    {
      id: "PY-1004",
      user: "Amina Mohammed",
      userId: "USER-6248",
      amount: "₦50,000",
      bank: "First Bank",
      account: "3210987654",
      date: "18 Apr 2023, 04:20 PM",
      status: "failed",
      fee: "₦0",
      netAmount: "₦50,000",
      reference: "PYREF567890",
      failureReason: "Invalid account number"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("pending");
  const [selectedPayouts, setSelectedPayouts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const payoutsPerPage = 5;

  // Filter payouts
  const filteredPayouts = payouts.filter(payout => {
    const matchesSearch = payout.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         payout.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || payout.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const indexOfLastPayout = currentPage * payoutsPerPage;
  const indexOfFirstPayout = indexOfLastPayout - payoutsPerPage;
  const currentPayouts = filteredPayouts.slice(indexOfFirstPayout, indexOfLastPayout);
  const totalPages = Math.ceil(filteredPayouts.length / payoutsPerPage);

  // Toggle payout selection
  const togglePayoutSelection = (payoutId) => {
    setSelectedPayouts(prev => 
      prev.includes(payoutId) 
        ? prev.filter(id => id !== payoutId) 
        : [...prev, payoutId]
    );
  };

  // Toggle select all
  const toggleSelectAll = () => {
    if (selectedPayouts.length === currentPayouts.length) {
      setSelectedPayouts([]);
    } else {
      setSelectedPayouts(currentPayouts.map(payout => payout.id));
    }
  };

  // Process payouts
  const processPayouts = (action) => {
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setPayouts(payouts.map(payout => {
        if (selectedPayouts.includes(payout.id)) {
          return { 
            ...payout, 
            status: action === "approve" ? "processing" : 
                   action === "reject" ? "failed" : payout.status,
            failureReason: action === "reject" ? "Manually rejected by admin" : payout.failureReason
          };
        }
        return payout;
      }));
      setSelectedPayouts([]);
      setIsProcessing(false);
    }, 1500);
  };

  // Retry failed payout
  const retryPayout = (payoutId) => {
    setPayouts(payouts.map(payout => 
      payout.id === payoutId ? { ...payout, status: "pending" } : payout
    ));
  };

  return (
    <div className="sm:p-6 p-3 mt-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md font-bold text-green-600 mb-1">Payouts Management</h1>
          <p className="text-gray-600 text-sm">Process and monitor user withdrawal requests</p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <div className="bg-purple-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mr-2">
            ₦{payouts.filter(p => p.status === 'pending').reduce((sum, p) => sum + parseInt(p.amount.replace(/[^0-9]/g, '')), 0).toLocaleString()} Pending
          </div>
          <button className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg flex items-center">
            <FiRefreshCw className="mr-2" /> Refresh
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-purple-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Payouts</p>
              <h3 className="text-2xl font-bold">
                {payouts.filter(p => p.status === 'pending').length}
              </h3>
            </div>
            <div className="text-purple-500 text-2xl">
              <FiClock />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Processing</p>
              <h3 className="text-2xl font-bold">
                {payouts.filter(p => p.status === 'processing').length}
              </h3>
            </div>
            <div className="text-blue-500 text-2xl">
              <FiRefreshCw />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Completed Today</p>
              <h3 className="text-2xl font-bold">
                {payouts.filter(p => p.status === 'completed').length}
              </h3>
            </div>
            <div className="text-green-500 text-2xl">
              <FiCheck />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-red-500">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Failed Today</p>
              <h3 className="text-2xl font-bold">
                {payouts.filter(p => p.status === 'failed').length}
              </h3>
            </div>
            <div className="text-red-500 text-2xl">
              <FiAlertCircle />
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
              placeholder="Search by user or reference..."
              className="pl-10 pr-4 sm:py-2 py-1 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="failed">Failed</option>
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

      {/* Bulk Actions (if payouts selected) */}
      {selectedPayouts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 text-blue-700 p-3 rounded-lg mb-4 flex items-center justify-between">
          <div>
            <span className="font-medium">{selectedPayouts.length} payout(s) selected</span>
            <span className="text-sm ml-2">
              Total: ₦{payouts
                .filter(p => selectedPayouts.includes(p.id))
                .reduce((sum, p) => sum + parseInt(p.amount.replace(/[^0-9]/g, '')), 0)
                .toLocaleString()}
            </span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => processPayouts("approve")}
              disabled={isProcessing}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded flex items-center text-sm disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <FiCheck className="mr-1" /> Approve
                </>
              )}
            </button>
            <button 
              onClick={() => processPayouts("reject")}
              disabled={isProcessing}
              className="bg-red-100 text-red-700 px-3 py-1 rounded flex items-center text-sm disabled:opacity-50"
            >
              <FiX className="mr-1" /> Reject
            </button>
          </div>
        </div>
      )}

      {/* Payouts Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input 
                    type="checkbox" 
                    checked={selectedPayouts.length === currentPayouts.length && currentPayouts.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-purple-600 focus:ring-purple-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reference</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bank Details</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentPayouts.length > 0 ? (
                currentPayouts.map((payout) => (
                  <tr key={payout.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input 
                        type="checkbox" 
                        checked={selectedPayouts.includes(payout.id)}
                        onChange={() => togglePayoutSelection(payout.id)}
                        className="rounded text-purple-600 focus:ring-purple-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {payout.reference}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <FiUser className="text-purple-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{payout.user}</div>
                          <div className="text-sm text-gray-500">{payout.userId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{payout.bank}</div>
                      <div className="text-sm text-gray-500">{payout.account}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{payout.amount}</div>
                      <div className="text-xs text-gray-500">Fee: {payout.fee}</div>
                      <div className="text-xs text-gray-500">Net: {payout.netAmount}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {payout.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        payout.status === 'pending' 
                          ? 'bg-purple-100 text-purple-800' 
                          : payout.status === 'processing'
                            ? 'bg-blue-100 text-blue-800'
                            : payout.status === 'completed'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                      }`}>
                        {payout.status.charAt(0).toUpperCase() + payout.status.slice(1)}
                        {payout.status === 'failed' && payout.failureReason && (
                          <span className="ml-1" title={payout.failureReason}>
                            <FiAlertCircle className="inline" />
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        {payout.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => processPayouts("approve", [payout.id])}
                              className="text-green-600 hover:text-green-900"
                              title="Approve"
                            >
                              <FiCheck />
                            </button>
                            <button 
                              onClick={() => processPayouts("reject", [payout.id])}
                              className="text-red-600 hover:text-red-900"
                              title="Reject"
                            >
                              <FiX />
                            </button>
                          </>
                        )}
                        {payout.status === 'failed' && (
                          <button 
                            onClick={() => retryPayout(payout.id)}
                            className="text-purple-600 hover:text-purple-900"
                            title="Retry"
                          >
                            <FiRefreshCw />
                          </button>
                        )}
                        <button className="text-gray-600 hover:text-gray-900" title="Details">
                          <FiEye />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-4 text-center text-sm text-gray-500">
                    No payouts found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredPayouts.length > payoutsPerPage && (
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
                  Showing <span className="font-medium">{indexOfFirstPayout + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(indexOfLastPayout, filteredPayouts.length)}
                  </span> of{' '}
                  <span className="font-medium">{filteredPayouts.length}</span> payouts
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

      {/* Payout Processing Panel */}
      <div className="bg-white sm:p-6 px-3 rounded-xl shadow-sm mt-6">
        <h3 className="text-lg font-bold mb-4">Payout Processing</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
          <div className="border rounded-lg p-4">
            <h4 className="font-bold mb-3 flex items-center">
              <FiSend className="text-blue-500 mr-2" />
              Bank Transfer
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Process approved payouts via bank transfer API
            </p>
            <button 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full"
              disabled={payouts.filter(p => p.status === 'approved').length === 0}
            >
              Process {payouts.filter(p => p.status === 'approved').length} Approved
            </button>
          </div>
          <div className="border rounded-lg p-4">
            <h4 className="font-bold mb-3 flex items-center">
              <FiDatabase className="text-purple-500 mr-2" />
              Reconciliation
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Match processed payouts with bank statements
            </p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg w-full">
              Reconcile Transactions
            </button>
          </div>
          <div className="border rounded-lg p-4">
            <h4 className="font-bold mb-3 flex items-center">
              <FiSliders className="text-green-500 mr-2" />
              Manual Override
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Manually mark payouts as completed if processed externally
            </p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg w-full">
              Manual Completion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayoutsPage;