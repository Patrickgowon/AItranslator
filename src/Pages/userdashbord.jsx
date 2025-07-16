import React, { useState } from "react"; 
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import {Link} from 'react-router-dom' 
import { Sun, LogOut, Settings, PieChart as ChartIcon, Wallet, Bell, Calendar, Shield } from "lucide-react";
import WalletPage from "./wallet";
import CalendarPage from "./calender";
import ReminderPage from "./reminder";
import SecurityPage from "./security";
import SettingsPage from "./setting";
import Header from "../component/header";
import ReferralPage from "./refferal";
import Userdashheader from "../component/userdashheader";

const savingsData = [ { name: "Jan", savings: 30000 }, 
    { name: "Feb", savings: 20000 }, { name: "Mar", savings: 40000 }, 
    { name: "Apr", savings: 45000 }, { name: "May", savings: 50000 },

];

const categoryData = [ { name: "Food", value: 40000 }, 
    { name: "Rent", value: 60000 }, { name: "Transport", value: 15000 }, 
    { name: "Shopping", value: 10000 }, 

];

const COLORS = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444"];

 const UserDashboard = () =>{ 
    const [data, setData] = useState(1)
    return ( 
    <div className=" flex  bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white"> 
        <Userdashheader/>
    <aside className="fixed h-[100vh]  w-64 bg-white mt-[4.5rem] dark:bg-gray-800 p-6 shadow-xl space-y-8 hidden md:block"> 
        <h2 className="text-sm  mb-4">patrickgowon@gmail.com</h2> 
        <nav className="space-y-4"> 
            <Link onClick={() => setData(1)} className="flex items-center gap-3 hover:text-green-600"><ChartIcon /> Overview</Link>
            <Link onClick={() => setData(2)} className="flex items-center gap-3 hover:text-green-600"><Wallet /> Wallet</Link> 
            <Link onClick={() => setData(3)} className="flex items-center gap-3 hover:text-green-600"><Calendar /> Calendar</Link>
            <Link onClick={() => setData(8)} className="flex items-center gap-3 hover:text-green-600"><Calendar /> Rewards/bonus</Link>  
            <Link onClick={() => setData(4)} className="flex items-center gap-3 hover:text-green-600"><Bell /> Reminders</Link> 
            <Link onClick={() => setData(5)} className="flex items-center gap-3 hover:text-green-600"><Shield /> Security</Link> 
            <Link onClick={() => setData(6)} className="flex items-center gap-3 hover:text-green-600"><Settings /> Settings</Link> 
            <Link to={'/login'} className="flex items-center gap-3 hover:text-green-600"><LogOut /> Logout</Link>
        </nav>
     </aside>   
    <main className={ `${data == 1 ?"" : "hidden"}  lg:pl-[17rem] pl-3 pr-3 flex-1  mt-16 md:p-10 space-y-10 `}>
    <header className="flex justify-between items-center">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <button className="bg-green-600 text-white p-2 rounded-full"><Sun /></button>
    </header>

    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 ">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-sm text-gray-500">Total Savings</h3>
        <p className="text-2xl font-bold text-green-600">₦250,000</p>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-sm text-gray-500">Monthly Budget</h3>
        <p className="text-2xl font-bold text-yellow-500">₦70,000</p>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-sm text-gray-500">Expenses (This Month)</h3>
        <p className="text-2xl font-bold text-red-500">₦42,000</p>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-sm text-gray-500">Savings Goals</h3>
        <p className="text-2xl font-bold text-blue-500">₦100,000</p>
      </div>
    </section>

    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-4">Monthly Savings Chart</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={savingsData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="savings" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-4">Expense Categories</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={80} label>
              {categoryData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 text-sm">
      <div className="bg-green-100 dark:bg-green-900 p-4 rounded-xl">💡 Tip: Spend less on impulse shopping this week!</div>
      <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-xl">🎯 Goal: You’re 50% to your ₦100k goal!</div>
      <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-xl">📅 Reminder: Rent due in 5 days</div>
      <div className="bg-red-100 dark:bg-red-900 p-4 rounded-xl">🔐 Security: 2FA Enabled</div>
    </section>
  </main>
    <section className={ `${data == 1 ? 'hidden' : ''} w-full lg:pl-[15.5rem] pl-0 mt-0 `}>
        {data == 2 && <WalletPage/>}
        {data == 3 && <CalendarPage/>}
        {data == 4 && <ReminderPage/>}
        {data == 5 && <SecurityPage/>}
        {data == 6 && <SettingsPage/>}
        {data == 8 && <ReferralPage/>}
    </section>
</div>

); 
}
export default UserDashboard;