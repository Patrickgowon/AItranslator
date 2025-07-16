import React, { useState } from 'react';
import { FiBell, FiPlus, FiTrash2, FiEdit, FiCalendar, FiDollarSign, FiRepeat, FiUsers, FiWifi, FiDroplet, FiZap } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Userdashheader from '../component/userdashheader';

const ReminderPage = () => {
  // Sample Naija reminders data
  const [reminders, setReminders] = useState([
    {
      id: 1,
      title: "PHCN Light Bill",
      type: "bill",
      category: "light",
      amount: 18000,
      date: "2023-11-10",
      time: "08:00",
      repeat: "monthly",
      enabled: true,
      ussdCode: "*123*18000#"
    },
    {
      id: 2,
      title: "Lagos Water Bill",
      type: "bill",
      category: "water",
      amount: 5000,
      date: "2023-11-15",
      time: "09:00",
      repeat: "monthly",
      enabled: true,
      ussdCode: "*123*5000#"
    },
    {
      id: 3,
      title: "MTN Data Renewal",
      type: "bill",
      category: "data",
      amount: 3000,
      date: "2023-11-05",
      time: "07:00",
      repeat: "monthly",
      enabled: true,
      ussdCode: "*123*3000#"
    },
    {
      id: 4,
      title: "Family Ajo Contribution",
      type: "group",
      amount: 10000,
      date: "2023-11-20",
      time: "19:00",
      repeat: "monthly",
      enabled: true,
      members: 8
    }
  ]);

  // Add new reminder modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newReminder, setNewReminder] = useState({
    title: "",
    type: "bill",
    category: "light",
    amount: "",
    date: "",
    time: "",
    repeat: "none",
    enabled: true
  });

  // Toggle reminder on/off
  const toggleReminder = (id) => {
    setReminders(reminders.map(reminder => 
      reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder
    ));
  };

  // Delete reminder
  const deleteReminder = (id) => {
    setReminders(reminders.filter(reminder => reminder.id !== id));
  };

  // Add new reminder
  const handleAddReminder = () => {
    const ussdCode = `*123*${newReminder.amount}#`; // Generate USSD code
    setReminders([...reminders, {
      ...newReminder,
      id: Math.max(...reminders.map(r => r.id)) + 1,
      amount: parseInt(newReminder.amount),
      ussdCode: newReminder.type === 'bill' ? ussdCode : undefined
    }]);
    setShowAddModal(false);
    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setNewReminder({
      title: "",
      type: "bill",
      category: "light",
      amount: "",
      date: "",
      time: "",
      repeat: "none",
      enabled: true
    });
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    switch(category) {
      case 'light': return <FiZap className="text-yellow-500" />;
      case 'water': return <FiDroplet className="text-blue-500" />;
      case 'data': return <FiWifi className="text-purple-500" />;
      default: return <FiDollarSign />;
    }
  };

  return (
      <div className='mt-16 dark:bg-gray-900 dark:text-white'>
        <div className='absolute left-0'>
        <Userdashheader />
        </div>
      <div className=" mx-auto p-4">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-1xl  font-bold">My Reminders</h1>
          <p className="text-gray-600">No go forget pay your bills & savings!</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-green-600 text-white sm:px-4 px-2 sm:text-sm text-xs sm:py-2 py-1 rounded-lg flex items-center sm:gap-2 gap-1"
        >
          <FiPlus />
          <span>Add New</span>
        </button>
      </div>

      {/* Reminders List */}
      <div className="space-y-4">
        {reminders.length > 0 ? (
          reminders.map(reminder => (
            <div key={reminder.id} className={`bg-white dark:bg-gray-800 dark:text-white p-4 rounded-sm shadow-sm border-l-4 ${
              reminder.type === 'bill' ? 'border-red-500 ' : 
              reminder.type === 'group' ? 'border-blue-500' : 'border-green-500'
            }`}>
              <div className="flex justify-between items-start">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full mt-1 ${
                    reminder.type === 'bill' ? 'bg-red-100 dark:bg-gray-900 dark:text-white text-red-600' : 
                    reminder.type === 'group' ? 'bg-blue-100 dark:bg-gray-900 dark:text-white text-blue-600' : 'bg-green-100 dark:bg-gray-900 dark:text-white text-green-600'
                  }`}>
                    {reminder.type === 'bill' ? getCategoryIcon(reminder.category) : 
                     reminder.type === 'group' ? <FiUsers /> : <FiDollarSign />}
                  </div>
                  <div>
                    <h3 className="font-bold">{reminder.title}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <FiCalendar className="mr-1" />
                        <span>{reminder.date} • {reminder.time}</span>
                      </div>
                      {reminder.repeat !== 'none' && (
                        <div className="flex items-center">
                          <FiRepeat className="mr-1" />
                          <span className="capitalize">{reminder.repeat}</span>
                        </div>
                      )}
                      <div className="flex items-center font-medium">
                        ₦{reminder.amount.toLocaleString()}
                      </div>
                      {reminder.type === 'group' && (
                        <div className="flex items-center">
                          <FiUsers className="mr-1" />
                          <span>{reminder.members} people</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => toggleReminder(reminder.id)}
                    className={`p-2 rounded-lg ${
                      reminder.enabled ? 'bg-green-100 dark:bg-gray-900 dark:text-white text-green-600' : 'bg-gray-100 text-gray-600'
                    }`}
                    title={reminder.enabled ? 'Disable' : 'Enable'}
                  >
                    <FiBell />
                  </button>
                  <button className="p-2 rounded-lg bg-blue-100 dark:bg-gray-900 dark:text-white text-blue-600" title="Edit">
                    <FiEdit />
                  </button>
                  <button 
                    onClick={() => deleteReminder(reminder.id)}
                    className="p-2 rounded-lg bg-red-100 dark:bg-gray-900 dark:text-white text-red-600" 
                    title="Delete"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 mt-4">
                {reminder.ussdCode && (
                  <button className="bg-green-600 dark:bg-gray-900 dark:text-white text-white px-3 py-1.5 rounded-lg text-sm flex items-center gap-1">
                    <span>Pay Now: {reminder.ussdCode}</span>
                  </button>
                )}
                <button className="bg-purple-100 dark:bg-gray-900 dark:text-white text-purple-600 px-3 py-1.5 rounded-lg text-sm flex items-center gap-1">
                  <FiCalendar />
                  <span>Snooze (1 Day)</span>
                </button>
                <button className="bg-gray-100 dark:bg-gray-900 dark:text-white text-gray-600 px-3 py-1.5 rounded-lg text-sm flex items-center gap-1">
                  <FaWhatsapp className="text-green-500" />
                  <span>Share on WhatsApp</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white dark:bg-gray-900 dark:text-white rounded-xl shadow-sm">
            <FiBell className="mx-auto text-4xl text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-700">No reminders set</h3>
            <p className="text-gray-500 mt-1">Add your first reminder to get started</p>
            <button 
              onClick={() => setShowAddModal(true)}
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg inline-flex items-center gap-2"
            >
              <FiPlus />
              Add Reminder
            </button>
          </div>
        )}
      </div>

      {/* Add Reminder Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 dark:text-white rounded-xl w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Add New Reminder</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Wetin be the reminder?</label>
                <input
                  type="text"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder({...newReminder, title: e.target.value})}
                  className="dark:bg-gray-900 dark:text-white w-full p-2 border border-gray-300 rounded-lg"
                  placeholder="e.g. PHCN Light Bill"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className=" block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    value={newReminder.type}
                    onChange={(e) => setNewReminder({...newReminder, type: e.target.value})}
                    className="dark:bg-gray-900 dark:text-white w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="bill">Bill Payment</option>
                    <option value="savings">Savings</option>
                    <option value="group">Group Contribution</option>
                  </select>
                </div>
                
                {newReminder.type === 'bill' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bill Type</label>
                    <select
                      value={newReminder.category}
                      onChange={(e) => setNewReminder({...newReminder, category: e.target.value})}
                      className="dark:bg-gray-900 dark:text-white w-full p-2 border border-gray-300 rounded-lg"
                    >
                      <option value="light">Light (PHCN)</option>
                      <option value="water">Water Bill</option>
                      <option value="data">Mobile Data</option>
                      <option value="cable">TV Subscription</option>
                    </select>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₦)</label>
                <input
                  type="number"
                  value={newReminder.amount}
                  onChange={(e) => setNewReminder({...newReminder, amount: e.target.value})}
                  className="dark:bg-gray-900 dark:text-white w-full p-2 border border-gray-300 rounded-lg"
                  placeholder="10000"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={newReminder.date}
                    onChange={(e) => setNewReminder({...newReminder, date: e.target.value})}
                    className="dark:bg-gray-900 dark:text-white w-full p-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                  <input
                    type="time"
                    value={newReminder.time}
                    onChange={(e) => setNewReminder({...newReminder, time: e.target.value})}
                    className="dark:bg-gray-900 dark:text-white w-full p-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">How often?</label>
                <select
                  value={newReminder.repeat}
                  onChange={(e) => setNewReminder({...newReminder, repeat: e.target.value})}
                  className="dark:bg-gray-900 dark:text-white w-full p-2 border border-gray-300 rounded-lg"
                >
                  <option value="none">One Time</option>
                  <option value="daily">Every Day</option>
                  <option value="weekly">Every Week</option>
                  <option value="monthly">Every Month</option>
                </select>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="enabled"
                  checked={newReminder.enabled}
                  onChange={(e) => setNewReminder({...newReminder, enabled: e.target.checked})}
                  className="h-4 w-4 text-green-600 rounded"
                />
                <label htmlFor="enabled" className="ml-2 text-sm text-gray-700">
                  Make reminder active
                </label>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleAddReminder}
                className="px-4 py-2 dark:bg-gray-900 dark:text-white bg-green-600 text-white rounded-lg"
              >
                Save Reminder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
      </div>
  );
};

export default ReminderPage;