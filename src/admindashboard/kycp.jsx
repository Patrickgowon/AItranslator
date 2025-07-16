import React, { useState } from 'react';
import {
  FiSearch, FiFilter, FiCheck, FiX, FiClock, FiUser, FiFileText,
  FiDownload, FiChevronDown, FiChevronLeft, FiChevronRight, FiAlertCircle
} from 'react-icons/fi';

const KYCHubPage = () => {
  // Sample KYC submission data
  const [submissions, setSubmissions] = useState([
    {
      id: "KYC-1001",
      user: "Patrick gowon",
      userId: "USER-4821",
      type: "Driver's License",
      date: "15 Jan 2023, 10:30 AM",
      status: "pending",
      documents: {
        idFront: "https://example.com/id_front.jpg",
        idBack: "https://example.com/id_back.jpg",
        selfie: "https://example.com/selfie.jpg",
        proofOfAddress: "https://example.com/poa.pdf"
      },
      userDetails: {
        email: "Series@example.com",
        phone: "+2348012345678",
        dob: "15/05/1985",
        address: "12 Victoria Island, Lagos"
      }
    },
    {
      id: "KYC-1002",
      user: "Godwin Mangai",
      userId: "USER-3912",
      type: "International Passport",
      date: "22 Feb 2023, 02:15 PM",
      status: "pending",
      documents: {
        idFront: "https://example.com/passport.jpg",
        selfie: "https://example.com/selfie2.jpg"
      },
      userDetails: {
        email: "chioma@example.com",
        phone: "+2348098765432",
        dob: "22/11/1990",
        address: "45 Ikeja, Lagos"
      }
    },
    {
      id: "KYC-1003",
      user: "Emeka Nwankwo",
      userId: "USER-7539",
      type: "National ID",
      date: "05 Mar 2023, 09:45 AM",
      status: "approved",
      documents: {
        idFront: "https://example.com/national_id.jpg",
        selfie: "https://example.com/selfie3.jpg",
        proofOfAddress: "https://example.com/poa2.pdf"
      },
      userDetails: {
        email: "emeka@example.com",
        phone: "+2348055512345",
        dob: "05/03/1982",
        address: "8 Enugu, Enugu State"
      }
    },
    {
      id: "KYC-1004",
      user: "Amina Mohammed",
      userId: "USER-6248",
      type: "Voter's Card",
      date: "18 Apr 2023, 04:20 PM",
      status: "rejected",
      reason: "Blurry ID photo",
      documents: {
        idFront: "https://example.com/voters_card.jpg",
        selfie: "https://example.com/selfie4.jpg"
      },
      userDetails: {
        email: "amina@example.com",
        phone: "+2348033344444",
        dob: "18/09/1995",
        address: "32 Kano, Kano State"
      }
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("pending");
  const [typeFilter, setTypeFilter] = useState("all");
  const [currentSubmission, setCurrentSubmission] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const submissionsPerPage = 5;

  // Filter submissions
  const filteredSubmissions = submissions.filter(sub => {
    const matchesSearch = sub.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         sub.userId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || sub.status === statusFilter;
    const matchesType = typeFilter === "all" || sub.type.toLowerCase().includes(typeFilter.toLowerCase());
    return matchesSearch && matchesStatus && matchesType;
  });

  // Pagination logic
  const indexOfLastSub = currentPage * submissionsPerPage;
  const indexOfFirstSub = indexOfLastSub - submissionsPerPage;
  const currentSubmissions = filteredSubmissions.slice(indexOfFirstSub, indexOfLastSub);
  const totalPages = Math.ceil(filteredSubmissions.length / submissionsPerPage);

  // Approve submission
  const approveSubmission = (id) => {
    setSubmissions(submissions.map(sub => 
      sub.id === id ? { ...sub, status: "approved", reason: "" } : sub
    ));
    setCurrentSubmission(null);
  };

  // Reject submission
  const rejectSubmission = (id) => {
    setSubmissions(submissions.map(sub => 
      sub.id === id ? { ...sub, status: "rejected", reason: rejectionReason } : sub
    ));
    setCurrentSubmission(null);
    setRejectionReason("");
  };

  return (
    <div className="sm:p-6 p-3 mt-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md  font-bold text-green-600 mb-1">KYC Verification Hub</h1>
          <p className="text-gray-600 text-sm">Review and verify user identity documents</p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <div className="bg-purple-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
            {submissions.filter(s => s.status === 'pending').length} Pending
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
              placeholder="Search by user name or ID..."
              className="pl-10 pr-4 sm:py-2 py-1 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="text-sm flex items-center flex-wrap space-x-2">
            <div className="mb-3 sm:mb-0 ml-2 sm:ml-0 flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="all">All Status</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2 " />
            </div>
            <div className="flex mb-2 sm:mb-0 items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="driver's license">Driver's License</option>
                <option value="international passport">International Passport</option>
                <option value="national id">National ID</option>
                <option value="voter's card">Voter's Card</option>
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

      {/* KYC Submissions Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentSubmissions.length > 0 ? (
                currentSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <FiUser className="text-green-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{sub.user}</div>
                          <div className="text-sm text-gray-500">{sub.userId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {sub.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {sub.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        sub.status === 'approved' 
                          ? 'bg-green-100 text-green-800' 
                          : sub.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                        {sub.status === 'rejected' && sub.reason && (
                          <span className="ml-1" title={sub.reason}>
                            <FiAlertCircle className="inline" />
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setCurrentSubmission(sub)}
                        className="text-purple-600 hover:text-purple-900 mr-3"
                      >
                        Review
                      </button>
                      {sub.status === 'pending' && (
                        <>
                          <button
                            onClick={() => approveSubmission(sub.id)}
                            className="text-green-600 hover:text-green-900 mr-3"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => {
                              setCurrentSubmission(sub);
                              setRejectionReason(sub.reason || "");
                            }}
                            className="text-red-600 hover:text-red-900"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                    No KYC submissions found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredSubmissions.length > submissionsPerPage && (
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
                  Showing <span className="font-medium">{indexOfFirstSub + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(indexOfLastSub, filteredSubmissions.length)}
                  </span> of{' '}
                  <span className="font-medium">{filteredSubmissions.length}</span> submissions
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

      {/* Submission Detail Modal */}
      {currentSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-purple-600">
                  KYC Submission Review - {currentSubmission.user}
                </h3>
                <button 
                  onClick={() => {
                    setCurrentSubmission(null);
                    setRejectionReason("");
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* User Details */}
                <div className="lg:col-span-1 bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold mb-3 text-lg">User Information</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">User ID</p>
                      <p className="font-medium">{currentSubmission.userId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{currentSubmission.userDetails.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium">{currentSubmission.userDetails.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Date of Birth</p>
                      <p className="font-medium">{currentSubmission.userDetails.dob}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-medium">{currentSubmission.userDetails.address}</p>
                    </div>
                  </div>
                </div>

                {/* Document Viewer */}
                <div className="lg:col-span-2">
                  <h4 className="font-bold mb-3 text-lg">Submitted Documents</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {/* ID Front */}
                    {currentSubmission.documents.idFront && (
                      <div className="border rounded-lg overflow-hidden">
                        <div className="bg-gray-100 p-2 border-b">
                          <FiFileText className="inline mr-2" />
                          <span>ID Front</span>
                        </div>
                        <div className="p-2 h-64 overflow-auto flex items-center justify-center bg-white">
                          <img 
                            src={currentSubmission.documents.idFront} 
                            alt="ID Front" 
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      </div>
                    )}

                    {/* ID Back */}
                    {currentSubmission.documents.idBack && (
                      <div className="border rounded-lg overflow-hidden">
                        <div className="bg-gray-100 p-2 border-b">
                          <FiFileText className="inline mr-2" />
                          <span>ID Back</span>
                        </div>
                        <div className="p-2 h-64 overflow-auto flex items-center justify-center bg-white">
                          <img 
                            src={currentSubmission.documents.idBack} 
                            alt="ID Back" 
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      </div>
                    )}

                    {/* Selfie */}
                    {currentSubmission.documents.selfie && (
                      <div className="border rounded-lg overflow-hidden">
                        <div className="bg-gray-100 p-2 border-b">
                          <FiUser className="inline mr-2" />
                          <span>Selfie</span>
                        </div>
                        <div className="p-2 h-64 overflow-auto flex items-center justify-center bg-white">
                          <img 
                            src={currentSubmission.documents.selfie} 
                            alt="Selfie" 
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      </div>
                    )}

                    {/* Proof of Address */}
                    {currentSubmission.documents.proofOfAddress && (
                      <div className="border rounded-lg overflow-hidden">
                        <div className="bg-gray-100 p-2 border-b">
                          <FiFileText className="inline mr-2" />
                          <span>Proof of Address</span>
                        </div>
                        <div className="p-2 h-64 overflow-auto flex items-center justify-center bg-white">
                          {currentSubmission.documents.proofOfAddress.endsWith('.pdf') ? (
                            <iframe 
                              src={currentSubmission.documents.proofOfAddress}
                              className="w-full h-full"
                              title="Proof of Address"
                            />
                          ) : (
                            <img 
                              src={currentSubmission.documents.proofOfAddress} 
                              alt="Proof of Address" 
                              className="max-h-full max-w-full object-contain"
                            />
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Approval/Rejection Section */}
                  {currentSubmission.status === 'pending' && (
                    <div className="border-t pt-4">
                      <h4 className="font-bold mb-3">Verification Decision</h4>
                      <div className="flex flex-col space-y-4">
                        <button
                          onClick={() => approveSubmission(currentSubmission.id)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center justify-center"
                        >
                          <FiCheck className="mr-2" /> Approve Verification
                        </button>
                        
                        <div className="border rounded-lg p-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Rejection Reason (required)
                          </label>
                          <textarea
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            rows="3"
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            placeholder="Explain why this submission is being rejected..."
                          />
                          <button
                            onClick={() => rejectSubmission(currentSubmission.id)}
                            disabled={!rejectionReason}
                            className={`mt-2 w-full bg-red-600 text-white px-4 py-2 rounded-lg flex items-center justify-center ${
                              !rejectionReason ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                          >
                            <FiX className="mr-2" /> Reject Verification
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Rejection Reason Display */}
                  {currentSubmission.status === 'rejected' && currentSubmission.reason && (
                    <div className="border-l-4 border-red-500 bg-red-50 p-4">
                      <h4 className="font-bold text-red-700 mb-1">Rejection Reason</h4>
                      <p>{currentSubmission.reason}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KYCHubPage;