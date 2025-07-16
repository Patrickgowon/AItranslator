import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiPlus, FiDollarSign, FiTarget, FiPieChart } from 'react-icons/fi';
import Userdashheader from '../component/userdashheader';

const CalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState('month'); // 'month' or 'week'

  // Sample data
  const transactions = [
    { id: 1, date: new Date(2023, 9, 15), amount: 15000, type: 'deposit', description: 'Auto-save' },
    { id: 2, date: new Date(2023, 9, 10), amount: 25000, type: 'withdrawal', description: 'Emergency' },
    { id: 3, date: new Date(2023, 9, 5), amount: 50000, type: 'deposit', description: 'Salary' },
  ];

  const savingsGoals = [
    { id: 1, targetDate: new Date(2023, 11, 31), amount: 500000, current: 250000, name: 'New Car' },
    { id: 2, targetDate: new Date(2023, 10, 15), amount: 100000, current: 75000, name: 'Vacation' },
  ];

  // Calendar logic
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const renderDays = () => {
    const days = [];
    const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
    const today = new Date();

    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 p-1 border border-gray-100"></div>);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      const isToday = today.toDateString() === dayDate.toDateString();
      const isSelected = selectedDate.toDateString() === dayDate.toDateString();
      const dayTransactions = transactions.filter(t => t.date.toDateString() === dayDate.toDateString());
      const dayGoals = savingsGoals.filter(g => g.targetDate.toDateString() === dayDate.toDateString());

      days.push(
        <div 
          key={i}
          onClick={() => setSelectedDate(dayDate)}
          className={`h-24 p-1 border border-gray-100 overflow-hidden cursor-pointer transition-all ${
            isSelected ? 'bg-purple-50 border-purple-200' : 'hover:bg-gray-50'
          }`}
        >
          <div className="flex justify-between">
            <span className={`text-sm font-medium ${
              isToday ? 'bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center' : ''
            }`}>
              {i}
            </span>
            {dayTransactions.length > 0 && (
              <FiDollarSign className={`text-xs ${
                dayTransactions.some(t => t.type === 'deposit') ? 'text-green-500' : 'text-red-500'
              }`} />
            )}
            {dayGoals.length > 0 && (
              <FiTarget className="text-xs text-blue-500" />
            )}
          </div>
          
          <div className="mt-1 space-y-1 overflow-y-auto max-h-16">
            {dayTransactions.slice(0, 2).map(txn => (
              <div key={txn.id} className={`text-xs p-0.5 rounded ${
                txn.type === 'deposit' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
              }`}>
                {txn.type === 'deposit' ? '+' : '-'}₦{(txn.amount/1000).toFixed(0)}k
              </div>
            ))}
            {dayGoals.slice(0, 1).map(goal => (
              <div key={goal.id} className="text-xs bg-blue-50 text-blue-700 p-0.5 rounded">
                {goal.name}
              </div>
            ))}
            {(dayTransactions.length > 2 || dayGoals.length > 1) && (
              <div className="text-xs text-gray-500">+ more</div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  const changeMonth = (offset) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  // Get transactions for selected date
  const selectedDateTransactions = transactions.filter(
    t => t.date.toDateString() === selectedDate.toDateString()
  );

  const selectedDateGoals = savingsGoals.filter(
    g => g.targetDate.toDateString() === selectedDate.toDateString()
  );

  return (
    <div className='mt-16 dark:bg-gray-900 dark:text-white'>
        
        <div className='absolute left-0 '>
        <Userdashheader />
        </div>
      
      <div className="max-w-6xl mx-auto sm:p-4  p-3 ">
      
      {/* Calendar Header */}
      <div className="flex justify-between items-center mb-6 overflow-x-scroll">
        <div className="flex items-center space-x-4">
          <h1 className="sm:text-2xl text-sm font-bold text-gray-800">Financial Calendar</h1>
          <div className="flex space-x-2">
            <button 
              onClick={() => setView('month')}
              className={`px-3 py-1 rounded-md text-sm ${
                view === 'month' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Month
            </button>
            <button 
              onClick={() => setView('week')}
              className={`px-3 py-1 rounded-md text-sm ${
                view === 'week' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Week
            </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => changeMonth(-1)}
            className="p-2 rounded-full hover:bg-gray-100 "
          >
            <FiChevronLeft className="text-gray-600" />
          </button>
          <h2 className="sm:text-xl text-sm font-semibold text-gray-700">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <button 
            onClick={() => changeMonth(1)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <FiChevronRight className="text-gray-600" />
          </button>
          <button className="bg-yellow-300 text-gray-700 sm:px-4 px-2 sm:py-2 py-1 sm:text-sm text-xs  rounded-lg flex items-center space-x-2">
            <FiPlus size={16} />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-0 mb-8  dark:bg-gray-800 dark:text-white">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
        {renderDays()}
      </div>

      {/* Selected Date Details */}
      <div className="grid md:grid-cols-3 gap-6 ">
        {/* Transactions */}
        <div className="bg-white p-6 rounded-xl shadow-sm dark:bg-gray-800 dark:text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Transactions</h3>
            <p className="text-sm text-gray-500">
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          
          {selectedDateTransactions.length > 0 ? (
            <div className="space-y-3">
              {selectedDateTransactions.map(txn => (
                <div key={txn.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      txn.type === 'deposit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      <FiDollarSign size={14} />
                    </div>
                    <div>
                      <h4 className="font-medium">{txn.description}</h4>
                      <p className="text-xs text-gray-500">Bank Transfer</p>
                    </div>
                  </div>
                  <p className={`font-medium ${
                    txn.type === 'deposit' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {txn.type === 'deposit' ? '+' : '-'}₦{txn.amount.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <FiDollarSign className="mx-auto text-2xl mb-2 text-gray-300" />
              <p>No transactions on this day</p>
            </div>
          )}
        </div>

        {/* Savings Goals */}
        <div className="bg-white p-6 rounded-xl shadow-sm dark:bg-gray-800 dark:text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Savings Goals</h3>
            <button className="text-purple-600 text-sm font-medium">Add Goal</button>
          </div>
          
          {selectedDateGoals.length > 0 ? (
            <div className="space-y-4 ">
              {selectedDateGoals.map(goal => (
                <div key={goal.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between mb-2">
                    <h4 className="font-medium">{goal.name}</h4>
                    <p className="text-sm text-blue-600">Due Today</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${(goal.current/goal.amount)*100}% `}}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>₦{goal.current.toLocaleString()}</span>
                    <span>₦{goal.amount.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <FiTarget className="mx-auto text-2xl mb-2 text-gray-300" />
              <p>No goals due on this day</p>
            </div>
          )}
        </div>

        {/* Stats Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm dark:bg-gray-800 dark:text-white">
          <h3 className="font-bold text-lg mb-4">Daily Summary</h3>
          <div className="space-y-4">
            <div className="bg-purple-50 p-4 rounded-lg dark:bg-gray-900 dark:text-white">
              <div className="flex justify-between items-center mb-1">
                <p className="text-sm text-purple-700">Net Flow</p>
                <FiPieChart className="text-purple-600" />
              </div>
              <h4 className="text-xl font-bold">
                {selectedDateTransactions.reduce((sum, txn) => {
                  return txn.type === 'deposit' ? sum + txn.amount : sum - txn.amount;
                }, 0) >= 0 ? '+' : ''}
                ₦{Math.abs(selectedDateTransactions.reduce((sum, txn) => {
                  return txn.type === 'deposit' ? sum + txn.amount : sum - txn.amount;
                }, 0)).toLocaleString()}
              </h4>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-green-50 p-3 rounded-lg dark:bg-gray-900 dark:text-white">
                <p className="text-xs text-green-600 mb-1">Income</p>
                <p className="font-medium">
                  +₦{selectedDateTransactions
                    .filter(t => t.type === 'deposit')
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toLocaleString()}
                </p>
              </div>
              
              <div className="bg-red-50 p-3 rounded-lg dark:bg-gray-900 dark:text-white">
                <p className="text-xs text-red-600 mb-1">Expenses</p>
                <p className="font-medium">
                  -₦{selectedDateTransactions
                    .filter(t => t.type === 'withdrawal')
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toLocaleString()}
                </p>
              </div>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Upcoming Goals</p>
              {savingsGoals
                .filter(g => g.targetDate > selectedDate && g.targetDate < new Date(selectedDate.getTime() + 7 * 24 * 60 * 60 * 1000))
                .slice(0, 2)
                .map(goal => (
                  <div key={goal.id} className="flex justify-between items-center mb-2 last:mb-0">
                    <p className="text-sm">{goal.name}</p>
                    <p className="text-xs text-gray-500">
                      {goal.targetDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                ))}
              {savingsGoals.filter(g => g.targetDate > selectedDate && g.targetDate < new Date(selectedDate.getTime() + 7 * 24 * 60 * 60 * 1000)).length === 0 && (
                <p className="text-xs text-gray-400">No upcoming goals this week</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>

    </div>
  );
};

export default CalendarPage;