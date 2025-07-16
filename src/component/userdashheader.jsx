import React, { useState } from "react";
import Darkmodebtn from "../lib/darkmodebtn";
import {Link} from 'react-router-dom'
import { Menu, X, LogOut, Settings, PieChart as ChartIcon, Wallet, Bell, Calendar, Shield } from "lucide-react"
const Userdashheader = () =>{
    const [showMenu, setShowMenu] = useState(false)
    
    return(
        <div>
            <header className="fixed top-0 w-full flex justify-between items-center p-4 shadow-md bg-white dark:bg-gray-800"> 
                <div className="flex">
                    <h1 className="sm:text-3xl text-1xl font-bold hidden sm:block">SmartSaver</h1>
                    <Link  className="hover:text-red-500 md:hidden block sm:left-60 left-22 relative mt-1">{showMenu? <X onClick={() => setShowMenu(false)} /> : <Menu onClick={() => setShowMenu(true)} />}</Link>
                </div>
                <Darkmodebtn/>
            </header>
            <section className={ `${showMenu == false? 'hidden': ''}  px-10 pt-10 w-fit shadow-lg bg-white absolute h-[100vh] dark:bg-gray-900 dark:text-white` }>
            <nav className="space-y-4"> 
            <Link to={'/dashboard'} className="flex items-center gap-3 hover:text-green-600"><ChartIcon /> Overview</Link>
            <Link to={'/wallet'}  className="flex items-center gap-3 hover:text-green-600"><Wallet /> Wallet</Link> 
            <Link to={'/calen'}  className="flex items-center gap-3 hover:text-green-600"><Calendar /> Calendar</Link>
            <Link to={'/refer'}  className="flex items-center gap-3 hover:text-green-600"><Calendar /> Rewards/bonus</Link>  
            <Link to={'/reminder'} className="flex items-center gap-3 hover:text-green-600"><Bell /> Reminders</Link> 
            <Link to={'/security'}  className="flex items-center gap-3 hover:text-green-600"><Shield /> Security</Link> 
            <Link to={'/setting'} className="flex items-center gap-3 hover:text-green-600"><Settings /> Settings</Link> 
            <Link to={'/login'} className="flex items-center gap-3 hover:text-green-600"><LogOut /> Logout</Link>
        </nav>
            </section>
        </div>
    )
}
export default Userdashheader;