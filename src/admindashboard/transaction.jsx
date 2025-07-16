import React, { useState } from 'react';
import {
  FiDollarSign, FiSearch, FiFilter, FiDownload, 
  FiChevronDown, FiChevronLeft, FiChevronRight,
  FiEye, FiClock, FiCheckCircle, FiXCircle
} from 'react-icons/fi';

const TransactionsPage = () => {
  // Sample transaction data
  const [transactions, setTransactions] = useState([
    {
      id: "TX-1001",
      user: "Series Gowon",
      type: "Deposit",
      amount: "₦50,000",
      date: "15 Jan 2023, 10:30 AM",
      status: "completed",
      method: "Bank Transfer",
      reference: "REF-789012"
    },
    {
      id: "TX-1002",
      user: "Godwin Mangai",
      type: "Withdrawal",
      amount: "₦120,000",
      date: "22 Feb 2023, 02:15 PM",
      status: "pending",
      method: "USSD",
      reference: "REF-345678"
    },
    {
      id: "TX-1003",
      user: "Emeka Nwankwo",
      type: "Deposit",
      amount: "₦75,000",
      date: "05 Mar 2023, 09:45 AM",
      status: "failed",
      method: "Card",
      reference: "REF-901234"
    },
    {
      id: "TX-1004",
      user: "Amina Mohammed",
      type: "Transfer",
      amount: "₦30,000",
      date: "18 Apr 2023, 04:20 PM",
      status: "completed",
      method: "SaveMili Wallet",
      reference: "REF-567890"
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedTransactions, setSelectedTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewingTransaction, setViewingTransaction] = useState(null);
  const transactionsPerPage = 5;

  // Filter transactions
  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         tx.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || tx.status === statusFilter;
    const matchesType = typeFilter === "all" || tx.type.toLowerCase() === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  // Pagination logic
  const indexOfLastTx = currentPage * transactionsPerPage;
  const indexOfFirstTx = indexOfLastTx - transactionsPerPage;
  const currentTransactions = filteredTransactions.slice(indexOfFirstTx, indexOfLastTx);
  const totalPages = Math.ceil(filteredTransactions.length / transactionsPerPage);

  // Toggle transaction selection
  const toggleTransactionSelection = (txId) => {
    setSelectedTransactions(prev => 
      prev.includes(txId) 
        ? prev.filter(id => id !== txId) 
        : [...prev, txId]
    );
  };

  // Toggle select all
  const toggleSelectAll = () => {
    if (selectedTransactions.length === currentTransactions.length) {
      setSelectedTransactions([]);
    } else {
      setSelectedTransactions(currentTransactions.map(tx => tx.id));
    }
  };

  // Change transaction status
  const changeTransactionStatus = (txId, newStatus) => {
    setTransactions(transactions.map(tx => 
      tx.id === txId ? { ...tx, status: newStatus } : tx
    ));
  };

  return (
    <div className="sm:p-6 p-3 mt-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md   font-bold text-green-600 mb-1">Transactions</h1>
          <p className="text-gray-600 text-sm">View and manage all financial transactions</p>
        </div>
        <button className="bg-green-600  text-white sm:px-4 sm:py-2 py-1 px-3 rounded-lg mt-4 md:mt-0">
          Generate Report
        </button>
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
          <div className="flex flex-wrap items-center space-x-2">
            <div className="text-sm ml-2 sm:ml-0 mb-2 sm:mb-0 flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="failed">Failed</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2" />
            </div>
            <div className="flex text-sm items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="deposit">Deposit</option>
                <option value="withdrawal">Withdrawal</option>
                <option value="transfer">Transfer</option>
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

      {/* Bulk Actions (if transactions selected) */}
      {selectedTransactions.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 text-blue-700 p-3 rounded-lg mb-4 flex items-center justify-between">
          <div>
            <span className="font-medium">{selectedTransactions.length} transaction(s) selected</span>
          </div>
          <div className="flex space-x-2">
            <button 
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded flex items-center text-sm"
              onClick={() => {
                setTransactions(transactions.map(tx => 
                  selectedTransactions.includes(tx.id) ? { ...tx, status: "completed" } : tx
                ));
                setSelectedTransactions([]);
              }}
            >
              <FiCheckCircle className="mr-1" /> Mark Complete
            </button>
            <button 
              className="bg-red-100 text-red-700 px-3 py-1 rounded flex items-center text-sm"
              onClick={() => {
                setTransactions(transactions.map(tx => 
                  selectedTransactions.includes(tx.id) ? { ...tx, status: "failed" } : tx
                ));
                setSelectedTransactions([]);
              }}
            >
              <FiXCircle className="mr-1" /> Mark Failed
            </button>
          </div>
        </div>
      )}

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input 
                    type="checkbox" 
                    checked={selectedTransactions.length === currentTransactions.length && currentTransactions.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-purple-600 focus:ring-purple-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentTransactions.length > 0 ? (
                currentTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input 
                        type="checkbox" 
                        checked={selectedTransactions.includes(tx.id)}
                        onChange={() => toggleTransactionSelection(tx.id)}
                        className="rounded text-purple-600 focus:ring-purple-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {tx.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{tx.user}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        tx.type === 'Deposit' 
                          ? 'bg-green-100 text-green-800' 
                          : tx.type === 'Withdrawal'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {tx.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {tx.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        tx.status === 'completed' 
                          ? 'bg-green-100 text-green-800' 
                          : tx.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}>
                        {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button 
                          className="text-purple-600 hover:text-purple-900"
                          onClick={() => setViewingTransaction(tx)}
                        >
                          <FiEye />
                        </button>
                        {tx.status === 'pending' && (
                          <>
                            <button 
                              className="text-green-600 hover:text-green-900"
                              onClick={() => changeTransactionStatus(tx.id, 'completed')}
                            >
                              <FiCheckCircle />
                            </button>
                            <button 
                              className="text-red-600 hover:text-red-900"
                              onClick={() => changeTransactionStatus(tx.id, 'failed')}
                            >
                              <FiXCircle />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-4 text-center text-sm text-gray-500">
                    No transactions found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredTransactions.length > transactionsPerPage && (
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
                  Showing <span className="font-medium">{indexOfFirstTx + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(indexOfLastTx, filteredTransactions.length)}
                  </span> of{' '}
                  <span className="font-medium">{filteredTransactions.length}</span> transactions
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

      {/* Transaction Details Modal */}
      {viewingTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-purple-600">Transaction Details</h3>
                <button 
                  onClick={() => setViewingTransaction(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Transaction ID</p>
                    <p className="font-medium">{viewingTransaction.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Reference</p>
                    <p className="font-medium">{viewingTransaction.reference}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">User</p>
                    <p className="font-medium">{viewingTransaction.user}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Type</p>
                    <p className="font-medium">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        viewingTransaction.type === 'Deposit' 
                          ? 'bg-green-100 text-green-800' 
                          : viewingTransaction.type === 'Withdrawal'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                      }`}>
                        {viewingTransaction.type}
                      </span>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Amount</p>
                    <p className="font-medium text-xl">{viewingTransaction.amount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <p className="font-medium">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        viewingTransaction.status === 'completed' 
                          ? 'bg-green-100 text-green-800' 
                          : viewingTransaction.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}>
                        {viewingTransaction.status.charAt(0).toUpperCase() + viewingTransaction.status.slice(1)}
                      </span>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date & Time</p>
                    <p className="font-medium">{viewingTransaction.date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Payment Method</p>
                    <p className="font-medium">{viewingTransaction.method}</p>
                  </div>
                </div>

                {viewingTransaction.status === 'pending' && (
                  <div className="flex space-x-3 pt-4 border-t">
                    <button 
                      onClick={() => {
                        changeTransactionStatus(viewingTransaction.id, 'completed');
                        setViewingTransaction(null);
                      }}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center"
                    >
                      <FiCheckCircle className="mr-2" /> Approve Transaction
                    </button>
                    <button 
                      onClick={() => {
                        changeTransactionStatus(viewingTransaction.id, 'failed');
                        setViewingTransaction(null);
                      }}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center"
                    >
                      <FiXCircle className="mr-2" /> Reject Transaction
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsPage;