import React from "react";
import Darkmodebtn from "../lib/darkmodebtn";
const Header = () =>{
    
    return(
        <header className="fixed top-0 w-full flex justify-between items-center p-4 shadow-md bg-white dark:bg-gray-800"> 
            <h1 className="sm:text-3xl text-1xl font-bold">SmartSaver</h1><Darkmodebtn/>
        </header>
    )
}
export default Header;