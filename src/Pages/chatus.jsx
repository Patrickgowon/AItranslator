import React, { useState } from 'react';
import { FiMessageSquare, FiSend, FiUser, FiClock, FiHelpCircle, FiPhone, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const ChatPage = () => {
  const [activeTab, setActiveTab] = useState('ai');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hello! Im', AMA: "your financial assistant. How can I help you today?", time:'Just now' },
  ]);

  const handleSendMessage = () => {
    if (message.trim() === '') return;
    
    // Add user message
    setMessages([...messages, 
      { id: messages.length + 1, sender: 'user', text: message, time: 'Just now' }
    ]);
    
    // Simulate AI response after 1 second
    setTimeout(() => {
      setMessages(prev => [...prev, 
        { id: prev.length + 2, sender: 'ai', text: 'I understand your question. Let me check that for you...', time: 'Just now' }
      ]);
    }, 1000);
    
    setMessage('');
  };

  const supportOptions = [
    { icon: <FiPhone className="text-green-600" />, title: "Call Support", contact: "+234 800 123 4567", available: "24/7" },
    { icon: <FaWhatsapp className="text-green-500" />, title: "WhatsApp", contact: "+234 812 345 6789", available: "9am - 5pm" },
    { icon: <FiMail className="text-blue-600" />, title: "Email", contact: "help@smartsave.ng", available: "24/7" },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-green-600 mb-2">Chat With Us</h1>
        <p className="text-gray-600">Get instant help from our AI assistant or human support team</p>
      </div>

      {/* Chat Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('ai')}
          className={ `${activeTab === 'ai' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-3 font-medium` }
        >
          <div className="flex items-center justify-center gap-2">
            <FiMessageSquare />
            <span>AI Assistant</span>
          </div>
        </button>
        <button
          onClick={() => setActiveTab('human')}
          className={ `${activeTab === 'human' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-3 font-medium` }
        >
          <div className="flex items-center justify-center gap-2">
            <FiUser />
            <span>Human Support</span>
          </div>
        </button>
      </div>

      {/* AI Chat Interface */}
      {activeTab === 'ai' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Chat Messages */}
          <div className="h-96 p-4 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`${msg.sender === 'user' ? 'justify-end' : 'justify-start'} flex` }
                >
                  <div
                    className={ `${msg.sender === 'user' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-800'} max-w-xs md:max-w-md rounded-lg p-3` }
                  >
                    <p>{msg.text}</p>
                    <p className={ `${msg.sender === 'user' ? 'text-purple-200' : 'text-gray-500'} text-xs mt-1` }>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button
                onClick={handleSendMessage}
                className="bg-green-600 text-white p-3 rounded-r-lg hover:bg-green-700"
              >
                <FiSend />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              AMA AI assistant • Always available
            </p>
          </div>
        </div>
      )}

      {/* Human Support Interface */}
      {activeTab === 'human' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 text-green-600 rounded-full">
                <FiHelpCircle className="text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Contact Our Support Team</h3>
                <p className="text-gray-600">
                  Our human support agents are available to help with your financial questions,
                  account issues, and more.
                </p>
              </div>
            </div>
          </div>

          {/* Support Options */}
          <div className="grid md:grid-cols-3 gap-4">
            {supportOptions.map((option, index) => (
              <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-gray-100 rounded-full">
                    {option.icon}
                  </div>
                  <h4 className="font-medium">{option.title}</h4>
                </div>
                <p className="text-gray-800 font-medium mb-1">{option.contact}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <FiClock className="mr-1" />
                  <span>{option.available}</span>
                </div>
                <button className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg text-sm">
                  Connect
                </button>
              </div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-4">Frequently Asked Questions</h3>
            <div className="space-y-3">
              {[
                "How do I reset my password?",
                "What's the USSD code for payments?",
                "How do I join group savings?",
                "Is my BVN information secure?"
              ].map((question, i) => (
                <div key={i} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  {question}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer Note */}
      <div className="text-center text-sm text-gray-500 mt-8">
        <p>Smart save Customer Support • Typically replies in under 5 minutes</p>
      </div>
    </div>
  );
};

export default ChatPage;