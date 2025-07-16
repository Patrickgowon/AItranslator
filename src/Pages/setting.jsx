import React, { useState } from 'react';
import { 
  FiUser, 
  FiBell, 
  FiLock, 
  FiCreditCard, 
  FiGlobe, 
  FiMoon, 
  FiHelpCircle, 
  FiLogOut,
  FiChevronRight 
} from 'react-icons/fi';
import { FaNairaSign } from 'react-icons/fa6';
import Userdashheader from '../component/userdashheader';

// Rest of your component code remains the same...

const SettingsPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [language, setLanguage] = useState('english');
  const [currency, setCurrency] = useState('ngn');

  // Sample user data
  const user = {
    name: "Patrick gowon",
    email: "patrickgowon@gmail.com",
    phone: "+234 812 345 6789",
    bvnVerified: true,
    tier: "Gold Member"
  };

  const settingsSections = [
    {
      title: "Account Settings",
      items: [
        { icon: <FiUser className="text-purple-600" />, title: "Personal Information", action: "Edit" },
        { icon: <FiLock className="text-blue-600" />, title: "Login & Security", action: "Manage" },
        { icon: <FiCreditCard className="text-green-600" />, title: "Payment Methods", action: "Add Card" }
      ]
    },
    {
      title: "Preferences",
      items: [
        { icon: <FiBell className="text-yellow-600" />, title: "Notifications", action: "Customize" },
        { icon: <FiGlobe className="text-cyan-600" />, title: "Language", action: "English" },
        { icon: <FaNairaSign className="text-green-600" />, title: "Currency", action: "NGN (₦)" },
        { icon: <FiMoon className="text-indigo-600" />, title: "Dark Mode", action: "Toggle" }
      ]
    },
    {
      title: "Support",
      items: [
        { icon: <FiHelpCircle className="text-orange-600" />, title: "Help Center", action: "Visit" },
        { icon: <FiUser className="text-red-600" />, title: "Contact Support", action: "Email/Call" }
      ]
    }
  ];

  return (
   <div className='mt-16 dark:bg-gray-900 dark:text-white'>
    <div className='absolute left-0'>
        <Userdashheader />
        </div>
      <div className={ `${darkMode ? 'bg-gray-900 text-white dark:bg-gray-900 dark:text-white' : 'dark:bg-gray-900 dark:text-white bg-gray-50 text-gray-900'}  mx-auto p-4 min-h-screen `}>
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-500">Manage your account and preferences</p>
      </div>

      {/* User Profile Card */}
      <div className={ `${darkMode ? 'bg-gray-800' : 'bg-white dark:bg-gray-800 dark:text-white'} p-5 rounded-xl shadow-sm mb-6`}>
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-gray-900 dark:text-white flex items-center justify-center text-green-600 text-2xl font-bold">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-bold">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`text-xs px-2 py-1 rounded-full ${
                user.bvnVerified ? 'bg-green-100 dark:bg-gray-900 dark:text-white text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {user.bvnVerified ? 'BVN Verified' : 'BVN Pending'}
              </span>
              <span className="text-xs bg-blue-100 dark:bg-gray-900 dark:text-white text-blue-800 px-2 py-1 rounded-full">
                {user.tier}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {settingsSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className={ `${darkMode ? 'bg-gray-800 ' : 'dark:bg-gray-800 dark:text-white bg-white'} rounded-xl shadow-sm overflow-hidden` }>
            <div className={ `${darkMode ? 'border-gray-700' : 'border-gray-200'} p-4 font-medium border-b` }>
              {section.title}
            </div>
            <div className="divide-y divide-gray-200 ">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:bg-gray-900 dark:text-white">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-full bg-opacity-20">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-medium">{item.title}</h3>
                      {item.title === "Language" && (
                        <p className="text-xs text-gray-500">App language: {language === 'english' ? 'English' : 'Pidgin'}</p>
                      )}
                      {item.title === "Currency" && (
                        <p className="text-xs text-gray-500">Display currency: {currency === 'ngn' ? 'Naira (₦)' : 'Dollar ($)'}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ">
                    {item.title === "Dark Mode" ? (
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          checked={darkMode}
                          onChange={() => setDarkMode(!darkMode)}
                        />
                        <div className="w-11 h-6 bg-gray-200 dark:bg-gray-900 dark:text-white peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                      </label>
                    ) : item.title === "Notifications" ? (
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          checked={notificationsEnabled}
                          onChange={() => setNotificationsEnabled(!notificationsEnabled)}
                        />
                        <div className="w-11 h-6 bg-gray-200 dark:bg-gray-900 dark:text-white peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                      </label>
                    ) : (
                      <>
                        <span className="text-sm text-gray-500">{item.action}</span>
                        <FiChevronRight className="text-gray-400" />
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <div className="mt-8">
        <button className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg border border-red-200 text-red-600 hover:bg-red-50">
          <FiLogOut />
          <span>Log Out</span>
        </button>
      </div>

      {/* App Version */}
      <div className="text-center text-sm text-gray-500 mt-8">
        SaveAMilli v1.2.3
      </div>
    </div>
   </div>
  );
};

export default SettingsPage;