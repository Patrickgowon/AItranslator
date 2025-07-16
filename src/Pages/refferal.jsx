import React, { useState } from 'react';
import { FiShare2, FiCopy, FiUsers, FiAward, FiGift, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook, FaTwitter, FaLink } from 'react-icons/fa';
import Userdashheader from '../component/userdashheader';

const ReferralPage = () => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('invite'); // 'invite' or 'rewards'

  // Sample data
  const referralStats = {
    totalEarned: 12500,
    pending: 3500,
    referrals: 8,
    nextMilestone: 5, // referrals needed for next reward
    shareLink: 'https://smartsave.ng/r/series123'
  };

  const rewardTiers = [
    { referrals: 5, bonus: 2000, achieved: true },
    { referrals: 10, bonus: 5000, achieved: false },
    { referrals: 20, bonus: 15000, achieved: false },
    { referrals: 50, bonus: 50000, achieved: false }
  ];

  const recentReferrals = [
    { name: 'Amina Lawal', date: '2 hours ago', status: 'Pending', amount: 500 },
    { name: 'Chike Obi', date: '1 day ago', status: 'Completed', amount: 500 },
    { name: 'Bola Ahmed', date: '3 days ago', status: 'Completed', amount: 500 }
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralStats.shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className='mt-16  dark:bg-gray-900 dark:text-white'>
      <div className='absolute left-0 '>
        <Userdashheader />
        </div>
      <div className=" mx-auto p-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-green-600 mb-2">Earn With Friends</h1>
        <p className="text-gray-600">Refer friends and earn ₦500 for each successful signup</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className=" dark:bg-gray-800 dark:text-white bg-white p-4 rounded-xl shadow-sm border border-purple-100">
          <p className="text-sm text-gray-500 mb-1">Total Earned</p>
          <h3 className="text-xl font-bold">₦{referralStats.totalEarned.toLocaleString()}</h3>
        </div>
        <div className="  bg-white  dark:bg-gray-800 dark:text-white p-4 rounded-xl shadow-sm border border-purple-100">
          <p className="text-sm text-gray-500 mb-1">Pending</p>
          <h3 className="text-xl font-bold">₦{referralStats.pending.toLocaleString()}</h3>
        </div>
        <div className="bg-white  dark:bg-gray-800 dark:text-white p-4 rounded-xl shadow-sm border border-purple-100">
          <p className="text-sm text-gray-500 mb-1">Referrals</p>
          <h3 className="text-xl font-bold">{referralStats.referrals}</h3>
        </div>
        <div className="bg-white  dark:bg-gray-800 dark:text-white p-4 rounded-xl shadow-sm border border-purple-100">
          <p className="text-sm text-gray-500 mb-1">Next Milestone</p>
          <h3 className="text-xl font-bold">{referralStats.nextMilestone} more</h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('invite')}
          className={ `${activeTab === 'invite' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-3 font-medium` }
        >
          Invite Friends
        </button>
        <button
          onClick={() => setActiveTab('rewards')}
          className={ `${activeTab === 'rewards' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'} flex-1 py-3 font-medium` }
        >
          Your Rewards
        </button>
      </div>

      {/* Invite Friends Tab */}
      {activeTab === 'invite' && (
        <div className="space-y-6">
          {/* Share Link Card */}
          <div className="bg-white  dark:bg-gray-800 dark:text-white p-5 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-3">Your Referral Link</h3>
            <div className="flex items-center mb-4">
              <div className="flex-1 bg-gray-100  dark:bg-gray-900 dark:text-white p-3 rounded-l-lg truncate text-sm">
                {referralStats.shareLink}
              </div>
              <button
                onClick={copyToClipboard}
                className="bg-green-600 text-white  dark:bg-gray-500 dark:text-white p-3 rounded-r-lg hover:bg-green-700 flex items-center"
              >
                <FiCopy className="mr-1" />
                <span>Copy</span>
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Or share directly via:</p>
              <div className="grid grid-cols-4 gap-2">
                <button className="bg-green-100  dark:bg-gray-900 dark:text-white text-green-800 p-3 rounded-lg flex flex-col items-center">
                  <FaWhatsapp className="text-xl mb-1" />
                  <span className="text-xs">WhatsApp</span>
                </button>
                <button className="bg-blue-100  dark:bg-gray-900 dark:text-white text-blue-800 p-3 rounded-lg flex flex-col items-center">
                  <FaFacebook className="text-xl mb-1" />
                  <span className="text-xs">Facebook</span>
                </button>
                <button className="bg-sky-100  dark:bg-gray-900 dark:text-white text-sky-800 p-3 rounded-lg flex flex-col items-center">
                  <FaTwitter className="text-xl mb-1" />
                  <span className="text-xs">Twitter</span>
                </button>
                <button className="bg-gray-100  dark:bg-gray-900 dark:text-white text-gray-800 p-3 rounded-lg flex flex-col items-center">
                  <FaLink className="text-xl mb-1" />
                  <span className="text-xs">Others</span>
                </button>
              </div>
            </div>

            <div className="bg-purple-50  dark:bg-gray-900 dark:text-white p-3 rounded-lg border border-purple-100">
              <p className="text-sm text-green-800">
                <span className="font-bold">How it works:</span> Share your link. Friends sign up and save at least ₦5,000. You both earn ₦500!
              </p>
            </div>
          </div>

          {/* Recent Referrals */}
          <div className="bg-white p-5 rounded-xl shadow-sm  dark:bg-gray-800 dark:text-white">
            <h3 className="font-bold text-lg mb-3">Recent Referrals</h3>
            <div className="space-y-3">
              {recentReferrals.map((ref, index) => (
                <div key={index} className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0">
                  <div>
                    <h4 className="font-medium">{ref.name}</h4>
                    <p className="text-sm text-gray-500">{ref.date}</p>
                  </div>
                  <div className={`text-right ${
                    ref.status === 'Completed' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    <p className="font-medium">₦{ref.amount}</p>
                    <p className="text-xs">{ref.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Rewards Tab */}
      {activeTab === 'rewards' && (
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="bg-white  dark:bg-gray-800 dark:text-white p-5 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold">Your Progress</h3>
              <span className="text-sm text-green-600">
                {referralStats.referrals} of 50 referrals
              </span>
            </div>
            <div className="w-full  dark:bg-gray-900 dark:text-white bg-gray-200 rounded-full h-2.5 mb-4">
              <div 
                className="bg-green-600 h-2.5 rounded-full" 
                style={{ width: `${(referralStats.referrals / 50) * 100}% `}}
              ></div>
            </div>

            <div className="space-y-4">
              {rewardTiers.map((tier, index) => (
                <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                  tier.achieved ? 'bg-green-50  dark:bg-gray-900 dark:text-white border border-green-200 ' : 'bg-gray-50  dark:bg-gray-900 dark:text-white'
                }`}>
                  <div className="flex items-center">
                    <div className={`p-2 rounded-full mr-3 ${
                      tier.achieved ? 'bg-green-100  text-green-600' : 'bg-gray-200 text-gray-600  dark:bg-gray-900 dark:text-white'
                    }`}>
                      <FiAward />
                    </div>
                    <div>
                      <h4 className="font-medium">
                        {tier.referrals} {tier.referrals === 1 ? 'Referral' : 'Referrals'}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {tier.achieved ? 'Achieved!' : `${tier.referrals - referralStats.referrals}, more to go`}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white  border border-green-200 ' : 'bg-gray-50  dark:bg-gray-900 dark:text-white  px-3 py-1 rounded-full text-sm font-medium">
                    ₦{tier.bonus.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How to Earn More */}
          <div className="bg-white  border border-green-200 ' : 'bg-gray-50  dark:bg-gray-900 dark:text-white p-5 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-3">Tips to Earn More</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="bg-purple-100 dark:bg-gray-900 dark:text-white text-green-600 p-1 rounded-full mr-3 mt-0.5">
                  <FiUsers className="text-sm" />
                </div>
                <span>Share on WhatsApp groups with friends & family</span>
              </li>
              <li className="flex items-start">
                <div className="bg-purple-100 dark:bg-gray-900 dark:text-white text-green-600 p-1 rounded-full mr-3 mt-0.5">
                  <FiShare2 className="text-sm" />
                </div>
                <span>Post your link on social media with #SaveWithFriends</span>
              </li>
              <li className="flex items-start">
                <div className="bg-purple-100 dark:bg-gray-900 dark:text-white text-green-600 p-1 rounded-full mr-3 mt-0.5">
                  <FiGift className="text-sm" />
                </div>
                <span>Offer to help friends set up their first savings goal</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Copy Feedback */}
      {copied && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg text-sm">
          Copied to clipboard!
        </div>
      )}
    </div>
    </div>
  );
};

export default ReferralPage;