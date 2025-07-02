import React, { useState } from "react"; 
import {  MessageSquare } from "lucide-react"; 
import {Link} from 'react-router-dom'
import { motion } from "framer-motion"; 
import { useNavigate } from "react-router-dom";
import Header from "../component/header";
import CountUp from "react-countup";

export default function LandingPage() { 
  
  

  const navigate = useNavigate();

 
  
  const handleSignup = () => navigate("/signup"); 
  
  return ( 
  <div className=""> 
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300"> 
    <Header/> 
  <motion.section className="bg-green-100 dark:bg-green-900 py-20 pt-40 px-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <h2 className="sm:text-5xl text-3xl font-bold mb-4">Save Smart. Live Better.</h2>
        <p className="max-w-2xl mx-auto text-lg mb-6">Track your income, expenses, and goals — all in one app.</p>
        <button onClick={handleSignup} className="bg-green-600 hover:bg-green-700 text-white sm:px-8 px-4 sm:py-3 py-2 rounded-full font-semibold">
          Get Started Free
        </button>
      </motion.section>
  
      <section className="py-12 px-6 bg-white dark:bg-gray-800 text-center">
        <h3 className="sm:text-3xl text-2xl font-bold mb-6">SmartSaver in Numbers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div><p className="sm:text-4xl text-2xl font-bold text-green-600"><CountUp duration={2} end={5000}  prefix="N" suffix="M+" /></p><p>Total Saved</p></div>
          <div><p className="sm:text-4xl text-2xl font-bold text-green-600"><CountUp duration={2} end={12000} prefix="N" suffix="TH+"/></p><p>Users Active</p></div>
          <div><p className="sm:text-4xl text-2xl font-bold text-green-600">4.9/5</p><p>User Rating</p></div>
        </div>
      </section>
  
      <section className="py-10 px-6 text-center">
        <h4 className="text-xl font-semibold mb-4">Trusted by over 10,000 smart savers</h4>
        <div className="flex justify-center gap-6 flex-wrap">
          <img src="https://dummyimage.com/100x40/000/fff&text=PayStack" alt="Paystack" />
          <img src="https://dummyimage.com/100x40/000/fff&text=Flutterwave" alt="Flutterwave" />
          <img src="https://dummyimage.com/100x40/000/fff&text=Zenith" alt="Zenith Bank" />
          <img src="https://dummyimage.com/100x40/000/fff&text=UBA" alt="UBA" />
        </div>
      </section>
  
      <motion.section className="py-20 px-3" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
        <h3 className="sm:text-4xl text-2xl font-bold text-center mb-12">What You Can Do with SmartSaver</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {[
            { title: "Track Expenses", desc: "Log every transaction to see where your money goes." },
            { title: "Income Overview", desc: "Add all your income sources and get a clear total view." },
            { title: "Set Monthly Budgets", desc: "Plan spending limits and stay within your goals." },
            { title: "Smart Wallet System", desc: "Manage money with pockets like Food, Rent, Transport, etc." },
            { title: "Analytics Dashboard", desc: "Visual charts to analyze your financial behavior." },
            { title: "Dark & Light Mode", desc: "Enjoy the experience your way — any time, any light." }
          ].map((item, i) => (
            <motion.div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-xl transition">
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
  
      <motion.section className="bg-gray-100 mx-1 dark:bg-gray-800 py-20 px-3" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
        <h3 className="sm:text-4xl text-2xl font-bold text-center mb-12">How It Works</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { step: "1️⃣", text: "Create your account in seconds" },
            { step: "2️⃣", text: "Add income & expenses easily" },
            { step: "3️⃣", text: "Track savings & hit your goals" }
          ].map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow text-center">
              <div className="text-4xl mb-4">{item.step}</div>
              <p className="text-lg font-medium">{item.text}</p>
            </div>
          ))}
        </div>
      </motion.section>
  
      <motion.section className="py-20 px-3" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
        <h3 className="sm:text-4xl text-2xl font-bold text-center mb-10">Why Choose SmartSaver?</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            "Save without stress — everything tracked for you.",
            "Stay on top of your bills with reminders.",
            "Get financial tips tailored to your habits.",
            "Plan ahead with savings goals.",
            "Simple UI anyone can use.",
            "Free to start, built for real people."
          ].map((benefit, i) => (
            <motion.div key={i} className="p-5 bg-green-100 dark:bg-green-800 rounded-xl shadow">
              <p className="text-md font-medium text-gray-800 dark:text-white">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
  
      <section className="bg-gray-100 dark:bg-gray-800 mx-1 py-20 px-3 text-center">
        <h3 className="sm:text-4xl text-2xl font-bold mb-10">What Our Users Are Saying</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { name: "Chika P.", comment: "I saved ₦50k in just 2 months using SmartSaver. This app is life-changing!" },
            { name: "Felix S.", comment: "As a student, I never knew where my money went until now. Very helpful!" },
            { name: "Ada D.", comment: "I love how easy it is to use. Plus, dark mode is a big win for me!" }
          ].map((user, index) => (
            <div key={index} className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow">
              <p className="text-md italic mb-2">“{user.comment}”</p>
              <p className="font-semibold">– {user.name}</p>
            </div>
          ))}
        </div>
      </section>
  
      <section className="py-16 px-6 bg-white dark:bg-gray-800 text-center">
        <h3 className="sm:text-3xl text-2xl font-bold mb-4">Stay Updated!</h3>
        <form className="flex flex-col sm:flex-row justify-center gap-4 max-w-xl mx-auto">
          <input type="email" placeholder="Enter your email" className="w-full px-4 py-2 rounded-md text-black" />
          <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium">
            Subscribe
          </button>
        </form>
      </section>
  
      <section className="bg-gray-100 mx-1 dark:bg-gray-800 py-16 px-6">
        <h3 className="sm:text-4xl text-2xl font-bold text-center mb-10">Frequently Asked Questions</h3>
        <div className="max-w-4xl mx-auto space-y-6">
          <div><h4 className="text-lg font-semibold">Is SmartSaver free to use?</h4><p className="text-sm">Yes, all basic features are free.</p></div>
          <div><h4 className="text-lg font-semibold">Can I use it on mobile?</h4><p className="text-sm">Yes, fully responsive and mobile-ready.</p></div>
          <div><h4 className="text-lg font-semibold">How do I reset my password?</h4><p className="text-sm">Click "Forgot Password" on the login page.</p></div>
        </div>
      </section>
  
      <section className="py-16 px-6 bg-white dark:bg-gray-900 text-center">
        <h3 className="sm:text-3xl text-2xl font-bold mb-6">Meet the Team</h3>
        <p>Built by passionate developers in Naija. 💻🇳🇬 — Series x Series</p>
      </section>
  
      <section className="py-16 px-6 bg-gray-100 dark:bg-gray-800 text-center">
        <h3 className="sm:text-3xl text-2xl font-bold mb-4">Refer & Earn</h3>
        <p>Invite your friends and earn bonus savings! 🔥</p>
      </section>
  
      <section className="py-20 px-6 text-center mx-1 bg-green-600 text-white">
        <h3 className="sm:text-4xl text-2xl font-bold mb-6">Join the SmartSaver Movement</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to={'/signup'}><button onClick={handleSignup} className="bg-white text-green-700 font-bold sm:px-6 px-3 sm:py-3 py-2 rounded-full">Create Account</button></Link>
          <Link to={'/login'}><button  className="bg-white text-green-700 font-bold sm:px-6 px-3 sm:py-3 py-2 rounded-full">Login</button></Link>
          
          
        </div>
      </section>
  
      <div className="fixed bottom-6 right-6 z-50">
        <Link to={'/chatus'}>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 sm:py-3 py-1 rounded-full shadow-lg hover:bg-green-700">
          <MessageSquare className="w-5 h-5" /> Chat with Us
        </button>
        </Link>
      </div>
  
      <footer className="bg-gray-200 dark:bg-gray-900 py-6 text-center">
        <p className="text-sm">&copy; 2025 SmartSaver | Built with 💻 by Series x Series</p>
      </footer>
    </div>
  </div>
  
  ); }