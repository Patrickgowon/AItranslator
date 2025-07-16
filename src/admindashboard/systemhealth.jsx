import React, { useState, useEffect } from 'react';
import { 
  FiServer, FiDatabase, FiActivity, 
  FiAlertCircle, FiRefreshCw, FiCheckCircle,
  FiClock, FiCpu, FiHardDrive
} from 'react-icons/fi';
import { 
  AreaChart, Area, BarChart, Bar, 
  LineChart, Line, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

// Mock data for charts
const cpuUsageData = [
  { time: '00:00', usage: 20 },
  { time: '04:00', usage: 45 },
  { time: '08:00', usage: 60 },
  { time: '12:00', usage: 75 },
  { time: '16:00', usage: 50 },
  { time: '20:00', usage: 30 },
  { time: '23:59', usage: 25 },
];

const memoryData = [
  { name: 'Used', value: 65 },
  { name: 'Free', value: 35 },
];

const errorLogs = [
  { id: 1, type: 'API Failed', message: 'Timeout on /transactions', time: '2 mins ago' },
  { id: 2, type: 'Database', message: 'Connection pool full', time: '15 mins ago' },
  { id: 3, type: 'Warning', message: 'High CPU usage', time: '1 hour ago' },
];

const SystemHealthPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [activeTab, setActiveTab] = useState('overview');

  // Simulate data refresh
  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 1000);
  };

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(refreshData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sm:p-6 p-3 max-w-7xl mx-auto mt-16">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="sm:text-2xl text-md font-bold text-green-600">System Health</h1>
          <p className="text-gray-600 text-sm">
            Last updated: {lastUpdated.toLocaleTimeString()} • 
            <button 
              onClick={refreshData} 
              className="ml-2 text-green-600 hover:underline flex items-center"
            >
              <FiRefreshCw className={`mr-1 ${isLoading ? 'animate-spin' : ''}`} /> 
              Refresh
            </button>
          </p>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Server Status */}
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Server Status</p>
              <h3 className="text-xl font-bold">Operational</h3>
            </div>
            <div className="text-green-500 text-2xl">
              <FiCheckCircle />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm text-gray-500">
            <FiServer className="mr-1" /> 
            AWS us-east-1 • 99.9% uptime
          </div>
        </div>

        {/* CPU Usage */}
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">CPU Usage</p>
              <h3 className="text-xl font-bold">42%</h3>
            </div>
            <div className="text-blue-500 text-2xl">
              <FiCpu />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm text-gray-500">
            <FiActivity className="mr-1" /> 
            Peak: 75% at 12:00 PM
          </div>
        </div>

        {/* Memory */}
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Memory</p>
              <h3 className="text-xl font-bold">65% Used</h3>
            </div>
            <div className="text-orange-500 text-2xl">
              <FiHardDrive />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm text-gray-500">
            8 GB Total • 2.8 GB Free
          </div>
        </div>

        {/* Database */}
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Database</p>
              <h3 className="text-xl font-bold">Healthy</h3>
            </div>
            <div className="text-green-500 text-2xl">
              <FiDatabase />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm text-gray-500">
            <FiClock className="mr-1" /> 
            Avg. query: 12ms
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b  border-gray-200 mb-6 ">
        {['overview', 'performance', 'errors', 'logs'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={` px-4 py-2 text-sm font-medium capitalize ${activeTab === tab ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:text-gray-700 text-[.6rem]'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        {/* Overview Tab (Default) */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* CPU Usage Chart */}
            <div>
              <h3 className="text-lg font-bold mb-4">CPU Usage (24h)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={cpuUsageData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="time" />
                    <YAxis unit="%" />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="usage" 
                      stroke="#4f46e5" 
                      fill="#a5b4fc" 
                      fillOpacity={0.2} 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Memory Usage */}
            <div>
              <h3 className="text-lg font-bold mb-4">Memory Allocation</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={memoryData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="name" />
                    <YAxis unit="%" />
                    <Tooltip />
                    <Bar 
                      dataKey="value" 
                      fill="#f97316" 
                      radius={[4, 4, 0, 0]} 
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Performance Tab */}
        {activeTab === 'performance' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold mb-4">API Response Times</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[
                  { endpoint: '/users', p50: 45, p95: 120 },
                  { endpoint: '/transactions', p50: 80, p95: 210 },
                  { endpoint: '/savings', p50: 60, p95: 150 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="endpoint" />
                  <YAxis unit="ms" />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="p50" 
                    stroke="#4f46e5" 
                    strokeWidth={2} 
                    name="Median (p50)" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="p95" 
                    stroke="#f43f5e" 
                    strokeWidth={2} 
                    name="Slowest (p95)" 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Errors Tab */}
        {activeTab === 'errors' && (
          <div>
            <h3 className="text-lg font-bold mb-4">Recent Errors</h3>
            <div className="space-y-3">
              {errorLogs.map((error) => (
                <div key={error.id} className="p-4 bg-red-50 rounded-lg flex items-start">
                  <FiAlertCircle className="text-red-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-medium">{error.type}</p>
                    <p className="text-sm text-gray-600">{error.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{error.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Logs Tab (Placeholder) */}
        {activeTab === 'logs' && (
          <div className="text-center py-8 text-gray-500">
            <FiDatabase className="mx-auto text-4xl mb-4" />
            <p>System logs will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemHealthPage;