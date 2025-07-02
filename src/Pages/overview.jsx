import React from "react"; 
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ["#00C49F", "#FF8042"];

const incomeExpenseData = [ { name: "Income", value: 600000 }, { name: "Expenses", value: 420000 }, ];

const spendingData = [ { day: "Mon", amount: 30000 }, { day: "Tue", amount: 40000 }, { day: "Wed", amount: 25000 }, { day: "Thu", amount: 50000 }, { day: "Fri", amount: 20000 }, { day: "Sat", amount: 30000 }, { day: "Sun", amount: 35000 }, ];

export default function UserDashboardOverview() {
     return( <div className="p-6 bg-gray-50 min-h-screen dark:bg-gray-900 text-gray-900 dark:text-white"> 
     <h2 className="text-3xl font-bold mb-6">Overview</h2>

{/* Savings Summary */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
    <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
      <h3 className="text-lg font-semibold">Total Balance</h3>
      <p className="text-2xl font-bold text-green-600">₦800,000</p>
    </div>
    <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
      <h3 className="text-lg font-semibold">Available</h3>
      <p className="text-2xl font-bold text-blue-500">₦500,000</p>
    </div>
    <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
      <h3 className="text-lg font-semibold">Goal Progress</h3>
      <p className="text-2xl font-bold text-purple-500">60%</p>
    </div>
  </div>

  {/* Income vs Expense */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
      <h3 className="text-lg font-semibold mb-4">Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={incomeExpenseData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {incomeExpenseData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>

    {/* Weekly Spending Chart */}
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
      <h3 className="text-lg font-semibold mb-4">Weekly Spending</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={spendingData}>
          <XAxis dataKey="day" stroke="#ccc" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="amount" fill="#00C49F" barSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>

  {/* Goal Tracker */}
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-10">
    <h3 className="text-lg font-semibold mb-4">Goal Tracker</h3>
    <div className="flex justify-between items-center">
      <div>
        <p className="font-medium">Buy New Phone</p>
        <p className="text-sm text-gray-500">₦120,000 / ₦200,000</p>
      </div>
      <div className="w-full ml-6">
        <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-3">
          <div className="bg-green-500 h-3 rounded-full" style={{ width: '60%' }}></div>
        </div>
      </div>
    </div>
  </div>

  {/* Quick Tips */}
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
    <h3 className="text-lg font-semibold mb-4">Reminders</h3>
    <ul className="list-disc list-inside text-sm">
      <li>You have spent 70% of your transport budget</li>
      <li>Add your recent income to update your balance</li>
    </ul>
  </div>
</div>

); }