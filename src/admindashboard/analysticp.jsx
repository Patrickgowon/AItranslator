import React, { useState } from 'react';
import {
  FiDollarSign, FiUsers, FiTrendingUp, FiPieChart,
  FiCalendar, FiRefreshCw, FiDownload
} from 'react-icons/fi';
import { FiChevronDown } from "react-icons/fi";

import { Line, Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  PointElement
);


const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - replace with API calls
  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  // Sample data based on time range
  const getDateLabels = () => {
    switch(timeRange) {
      case '7d': return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      case '30d': return Array.from({length: 30}, (_, i) => Day `${i+1}`);
      case '90d': return ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8', 'Week 9', 'Week 10', 'Week 11', 'Week 12', 'Week 13'];
      default: return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    }
  };

  const dateLabels = getDateLabels();

  // Chart data configurations
  const transactionData = {
    labels: dateLabels,
    datasets: [
      {
        label: 'Deposits',
        data: dateLabels.map(() => Math.floor(Math.random() * 1000000) + 500000),
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.3,
        fill: true
      },
      {
        label: 'Withdrawals',
        data: dateLabels.map(() => Math.floor(Math.random() * 800000) + 300000),
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        tension: 0.3,
        fill: true
      }
    ]
  };

  const userGrowthData = {
    labels: dateLabels,
    datasets: [
      {
        label: 'New Users',
        data: dateLabels.map(() => Math.floor(Math.random() * 200) + 50),
        backgroundColor: '#9C27B0',
        borderRadius: 4
      }
    ]
  };

  const savingsDistributionData = {
    labels: ['Daily Savings', 'Target Savings', 'Fixed Savings', 'Group Savings'],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: [
          '#4CAF50',
          '#2196F3',
          '#FF9800',
          '#9C27B0'
        ],
        borderWidth: 1
      }
    ]
  };

  // Key metrics
  const metrics = [
    {
      title: "Total Volume",
      value: "₦48.7M",
      change: "+12.5%",
      isPositive: true,
      icon: <FiDollarSign className="text-2xl" />
    },
    {
      title: "Active Users",
      value: "8,421",
      change: "+8.2%",
      isPositive: true,
      icon: <FiUsers className="text-2xl" />
    },
    {
      title: "Avg. Savings",
      value: "₦62,300",
      change: "-2.1%",
      isPositive: false,
      icon: <FiTrendingUp className="text-2xl" />
    },
    {
      title: "Completion Rate",
      value: "94.7%",
      change: "+1.3%",
      isPositive: true,
      icon: <FiPieChart className="text-2xl" />
    }
  ];

  return (
    <div className="sm:p-6 p-3 mt-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md  font-bold text-green-600 mb-1">Analytics Dashboard</h1>
          <p className="text-gray-600 text-sm">Track SaveMili's performance and growth metrics</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
            <FiCalendar className="text-gray-400 mr-2" />
            <select 
              className=" appearance-none bg-transparent focus:outline-none"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="12m">Last 12 Months</option>
            </select>
            <FiChevronDown className="text-gray-400 ml-2" />
          </div>
          <button 
            onClick={refreshData}
            className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg flex items-center"
            disabled={isLoading}
          >
            <FiRefreshCw className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm">{metric.title}</p>
                <h3 className="text-2xl font-bold mt-1">{metric.value}</h3>
              </div>
              <div className="p-2 bg-purple-100 text-green-600 rounded-lg">
                {metric.icon}
              </div>
            </div>
            <p className={ `mt-3 text-sm flex items-center ${metric.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {metric.isPositive ? (
                <FiTrendingUp className="mr-1" />
              ) : (
                <FiTrendingUp className="mr-1 transform rotate-180" />
              )}
              {metric.change} {timeRange === '7d' ? 'vs last week' : timeRange === '30d' ? 'vs last month' : 'vs last year'}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Transaction Volume Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Transaction Volume</h3>
            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center">
              <FiDownload className="mr-1" /> Export
            </button>
          </div>
          <div className="h-80">
            <Line 
              data={transactionData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'top',
                  },
                  tooltip: {
                    callbacks: {
                      label: (context) => {
                        return `₦${context.raw.toLocaleString()}`;
                      }
                    }
                  }
                },
                scales: {
                  y: {
                    ticks: {
                      callback: (value) => `₦${value.toLocaleString()}`
                    }
                  }
                }
              }}
            />
          </div>
        </div>

        {/* User Growth Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">User Growth</h3>
            <button className="text-green-600 hover:text-purple-700 text-sm font-medium flex items-center">
              <FiDownload className="mr-1" /> Export
            </button>
          </div>
          <div className="h-80">
            <Bar
              data={userGrowthData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true
                  }
                }
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Savings Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-1">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Savings Distribution</h3>
            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center">
              <FiDownload className="mr-1" /> Export
            </button>
          </div>
          <div className="h-64">
            <Pie
              data={savingsDistributionData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'right'
                  },
                  tooltip: {
                    callbacks: {
                      label: (context) => {
                        return `${context.label}: ${context.raw}%`;
                      }
                    }
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Top Performing Plans */}
        <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-1">
          <h3 className="text-lg font-bold mb-4">Top Performing Plans</h3>
          <div className="space-y-4">
            {[
              { name: "Daily Mili", users: "3,421", avg: "₦25,000", growth: "+18%" },
              { name: "Target Savings", users: "2,843", avg: "₦42,500", growth: "+12%" },
              { name: "Fixed Savings", users: "1,927", avg: "₦75,000", growth: "+5%" },
              { name: "Group Savings", users: "1,230", avg: "₦38,000", growth: "+22%" },
            ].map((plan, index) => (
              <div key={index} className="flex justify-between items-center border-b pb-3">
                <div>
                  <h4 className="font-medium">{plan.name}</h4>
                  <p className="text-sm text-gray-500">{plan.users} users</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{plan.avg}</p>
                  <p className={`text-sm ${plan.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {plan.growth} growth
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm lg:col-span-1">
          <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: "New withdrawal request", amount: "₦150,000", time: "5 mins ago" },
              { action: "User completed KYC", user: "Adeola Johnson", time: "23 mins ago" },
              { action: "Large deposit", amount: "₦1,200,000", time: "1 hour ago" },
              { action: "New savings plan created", plan: "Student Savings", time: "2 hours ago" },
            ].map((activity, index) => (
              <div key={index} className="flex items-start">
                <div className="bg-purple-100 text-purple-600 p-1 rounded-full mr-3 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-medium">{activity.action}</span>
                    {activity.amount && ` of ${activity.amount}`}
                    {activity.user && ` by ${activity.user}`}
                    {activity.plan && `: ${activity.plan}`}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;