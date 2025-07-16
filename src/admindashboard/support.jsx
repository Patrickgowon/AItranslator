import React, { useState } from 'react';
import {
  FiSearch, FiFilter, FiPlus, FiMessageSquare, FiUser, FiMail,
  FiAlertTriangle, FiAlertCircle, FiCheckCircle, FiClock,
  FiChevronDown, FiPaperclip, FiSend, FiTag
} from 'react-icons/fi';

const SupportPage = () => {
  // Sample ticket data
  const [tickets, setTickets] = useState([
    {
      id: "TICKET-1001",
      user: "Tunde Adeleke",
      userId: "USER-4821",
      subject: "Unable to withdraw funds",
      message: "I've been trying to withdraw my savings but keep getting an error message. Please help!",
      category: "Withdrawals",
      priority: "high",
      status: "open",
      assignedTo: "",
      createdAt: "15 Jan 2023, 10:30 AM",
      replies: []
    },
    {
      id: "TICKET-1002",
      user: "Chioma Okafor",
      userId: "USER-3912",
      subject: "Account verification issues",
      message: "My KYC verification has been pending for 5 days now. When will it be reviewed?",
      category: "Account Verification",
      priority: "medium",
      status: "in-progress",
      assignedTo: "Admin 1",
      createdAt: "22 Feb 2023, 02:15 PM",
      replies: [
        {
          id: "REPLY-1001",
          sender: "Admin 1",
          message: "We're reviewing your documents and will update you within 24 hours.",
          sentAt: "22 Feb 2023, 03:45 PM",
          isAdmin: true
        }
      ]
    },
    {
      id: "TICKET-1003",
      user: "Emeka Nwankwo",
      userId: "USER-7539",
      subject: "Savings plan question",
      message: "How do I change my daily savings amount?",
      category: "Savings Plans",
      priority: "low",
      status: "resolved",
      assignedTo: "Admin 2",
      createdAt: "05 Mar 2023, 09:45 AM",
      replies: [
        {
          id: "REPLY-1002",
          sender: "Admin 2",
          message: "You can adjust your savings amount from the plan settings page.",
          sentAt: "05 Mar 2023, 10:30 AM",
          isAdmin: true
        },
        {
          id: "REPLY-1003",
          sender: "Emeka Nwankwo",
          message: "Thanks, I found it!",
          sentAt: "05 Mar 2023, 11:15 AM",
          isAdmin: false
        }
      ]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("open");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [currentTicket, setCurrentTicket] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ticketsPerPage = 5;
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);

  // Response templates
  const templates = [
    { name: "KYC Approval", text: "Your documents have been verified and your account is now fully active." },
    { name: "Withdrawal Issue", text: "We're looking into your withdrawal issue and will get back to you shortly." },
    { name: "Savings Plan", text: "You can manage your savings plan settings from your dashboard." }
  ];

  // Filter tickets
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         ticket.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || ticket.priority === priorityFilter;
    const matchesCategory = categoryFilter === "all" || ticket.category.toLowerCase().includes(categoryFilter.toLowerCase());
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  // Pagination logic
  const indexOfLastTicket = currentPage * ticketsPerPage;
  const indexOfFirstTicket = indexOfLastTicket - ticketsPerPage;
  const currentTickets = filteredTickets.slice(indexOfFirstTicket, indexOfLastTicket);
  const totalPages = Math.ceil(filteredTickets.length / ticketsPerPage);

  // Change ticket status
  const changeTicketStatus = (ticketId, newStatus) => {
    setTickets(tickets.map(ticket => 
      ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
    ));
  };

  // Assign ticket
  const assignTicket = (ticketId, agent) => {
    setTickets(tickets.map(ticket => 
      ticket.id === ticketId ? { ...ticket, assignedTo: agent } : ticket
    ));
  };

  // Send reply
  const sendReply = () => {
    if (!newMessage.trim()) return;
    
    const newReply = {
      id: REPLY-`${Date.now()}`,
      sender: "Admin", // Replace with actual admin name
      message: newMessage,
      sentAt: new Date().toLocaleString('en-US', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      isAdmin: true
    };

    setTickets(tickets.map(ticket => 
      ticket.id === currentTicket.id 
        ? { ...ticket, replies: [...ticket.replies, newReply], status: "in-progress" } 
        : ticket
    ));
    setNewMessage("");
  };

  // Apply template
  const applyTemplate = (templateText) => {
    setNewMessage(templateText);
    setShowTemplateMenu(false);
  };

  return (
    <div className="p-6 mt-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md font-bold text-green-600 mb-1">Support Tickets</h1>
          <p className="text-gray-600 text-sm">Manage all customer support requests</p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium mr-2">
            {tickets.filter(t => t.status === 'open').length} Urgent
          </div>
          <div className="bg-purple-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
            {tickets.filter(t => t.status === 'in-progress').length} In Progress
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
              placeholder="Search by user or subject..."
              className="pl-10 pr-4 sm:py-2 py-1 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap text-sm gap-3 sm:gap-0 items-center space-x-2">
            <div className="flex items-center border ml-2 sm:ml-0 border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2" />
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="all">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2" />
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
              <FiFilter className="text-gray-400 mr-2" />
              <select 
                className="appearance-none bg-transparent focus:outline-none"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="withdrawals">Withdrawals</option>
                <option value="account verification">Account Verification</option>
                <option value="savings plans">Savings Plans</option>
                <option value="deposits">Deposits</option>
                <option value="general">General</option>
              </select>
              <FiChevronDown className="text-gray-400 ml-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ticket ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentTickets.length > 0 ? (
                currentTickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {ticket.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{ticket.user}</div>
                      <div className="text-sm text-gray-500">{ticket.userId}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {ticket.subject}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {ticket.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        ticket.priority === 'high' 
                          ? 'bg-red-100 text-red-800' 
                          : ticket.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                      }`}>
                        {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        ticket.status === 'open' 
                          ? 'bg-purple-100 text-purple-800' 
                          : ticket.status === 'in-progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                      }`}>
                        {ticket.status === 'in-progress' ? 'In Progress' : ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setCurrentTicket(ticket)}
                        className="text-green-600 hover:text-green-900"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
                    No support tickets found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredTickets.length > ticketsPerPage && (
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
                  Showing <span className="font-medium">{indexOfFirstTicket + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(indexOfLastTicket, filteredTickets.length)}
                  </span> of{' '}
                  <span className="font-medium">{filteredTickets.length}</span> tickets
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
                          ? 'z-10 bg-purple-50 border-green-500 text-green-600'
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

      {/* Ticket Detail Modal */}
      {currentTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-green-600 mb-1">
                    {currentTicket.subject}
                  </h3>
                  <p className="text-gray-600">Ticket ID: {currentTicket.id}</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => {
                      changeTicketStatus(currentTicket.id, 
                        currentTicket.status === 'resolved' ? 'open' : 'resolved');
                    }}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      currentTicket.status === 'resolved' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {currentTicket.status === 'resolved' ? 'Reopen' : 'Mark Resolved'}
                  </button>
                  <button 
                    onClick={() => setCurrentTicket(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Ticket Info */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-3">Ticket Details</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">User</p>
                        <p className="font-medium">{currentTicket.user} ({currentTicket.userId})</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Created</p>
                        <p className="font-medium">{currentTicket.createdAt}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Category</p>
                        <p className="font-medium">{currentTicket.category}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Priority</p>
                        <div className="flex items-center">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            currentTicket.priority === 'high' 
                              ? 'bg-red-100 text-red-800' 
                              : currentTicket.priority === 'medium'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                          }`}>
                            {currentTicket.priority.charAt(0).toUpperCase() + currentTicket.priority.slice(1)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Status</p>
                        <div className="flex items-center">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            currentTicket.status === 'open' 
                              ? 'bg-purple-100 text-purple-800' 
                              : currentTicket.status === 'in-progress'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-gray-100 text-gray-800'
                          }`}>
                            {currentTicket.status === 'in-progress' ? 'In Progress' : currentTicket.status.charAt(0).toUpperCase() + currentTicket.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Assigned To</p>
                        <select
                          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          value={currentTicket.assignedTo}
                          onChange={(e) => assignTicket(currentTicket.id, e.target.value)}
                        >
                          <option value="">Unassigned</option>
                          <option value="Admin 1">Admin 1</option>
                          <option value="Admin 2">Admin 2</option>
                          <option value="Admin 3">Admin 3</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-3">Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => changeTicketStatus(currentTicket.id, 'open')}
                        className="bg-purple-100 text-green-800 p-2 rounded text-sm"
                      >
                        Mark Open
                      </button>
                      <button 
                        onClick={() => changeTicketStatus(currentTicket.id, 'in-progress')}
                        className="bg-blue-100 text-blue-800 p-2 rounded text-sm"
                      >
                        Mark In Progress
                      </button>
                      <button 
                        onClick={() => changeTicketStatus(currentTicket.id, 'resolved')}
                        className="bg-gray-100 text-gray-800 p-2 rounded text-sm"
                      >
                        Mark Resolved
                      </button>
                      <button 
                        onClick={() => {
                          const newPriority = 
                            currentTicket.priority === 'high' ? 'medium' :
                            currentTicket.priority === 'medium' ? 'low' : 'high';
                          setTickets(tickets.map(t => 
                            t.id === currentTicket.id ? { ...t, priority: newPriority } : t
                          ));
                        }}
                        className="bg-yellow-100 text-yellow-800 p-2 rounded text-sm"
                      >
                        Change Priority
                      </button>
                    </div>
                  </div>
                </div>

                {/* Conversation */}
                <div className="lg:col-span-2">
                  <div className="border rounded-lg overflow-hidden mb-4">
                    <div className="bg-gray-100 p-3 border-b">
                      <div className="flex items-center">
                        <div className="bg-green-100 text-green-600 p-1 rounded-full mr-2">
                          <FiUser className="text-sm" />
                        </div>
                        <div>
                          <p className="font-medium">{currentTicket.user}</p>
                          <p className="text-xs text-gray-500">{currentTicket.createdAt}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-white">
                      <p>{currentTicket.message}</p>
                    </div>
                  </div>

                  {/* Replies */}
                  {currentTicket.replies.map((reply) => (
                    <div 
                      key={reply.id} 
                      className={`border rounded-lg overflow-hidden mb-4 ${
                        reply.isAdmin ? 'border-purple-200' : 'border-gray-200'
                      }`}
                    >
                      <div className={`p-3 border-b ${
                        reply.isAdmin ? 'bg-purple-50' : 'bg-gray-50'
                      }`}>
                        <div className="flex items-center">
                          <div className={`p-1 rounded-full mr-2 ${
                            reply.isAdmin ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {reply.isAdmin ? (
                              <FiUser className="text-sm" />
                            ) : (
                              <FiUser className="text-sm" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{reply.sender}</p>
                            <p className="text-xs text-gray-500">{reply.sentAt}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white">
                        <p>{reply.message}</p>
                      </div>
                    </div>
                  ))}

                  {/* Reply Box */}
                  <div className="border rounded-lg overflow-hidden mt-6">
                    <div className="bg-gray-100 p-3 border-b flex justify-between items-center">
                      <div className="flex items-center">
                        <FiMessageSquare className="text-gray-500 mr-2" />
                        <span className="font-medium">Reply to Ticket</span>
                      </div>
                      <div className="relative">
                        <button 
                          onClick={() => setShowTemplateMenu(!showTemplateMenu)}
                          className="text-purple-600 hover:text-purple-800 text-sm flex items-center"
                        >
                          <FiTag className="mr-1" /> Templates
                        </button>
                        {showTemplateMenu && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 py-1">
                            {templates.map((template, index) => (
                              <button
                                key={index}
                                onClick={() => applyTemplate(template.text)}
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                {template.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="p-4 bg-white">
                      <textarea
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 mb-3"
                        rows="4"
                        placeholder="Type your response here..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                      />
                      <div className="flex justify-between items-center">
                        <button className="text-gray-500 hover:text-gray-700">
                          <FiPaperclip />
                        </button>
                        <button
                          onClick={sendReply}
                          disabled={!newMessage.trim()}
                          className={`bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center ${
                            !newMessage.trim() ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          <FiSend className="mr-2" /> Send Reply
                        </button>
                      </div>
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

export default SupportPage;