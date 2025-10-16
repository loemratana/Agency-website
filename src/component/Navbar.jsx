import React, { useState, useEffect } from 'react';
import { Link } from "react-scroll";
import { MdMenuBook } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import { IoMenu } from "react-icons/io5";

import Logo from "../assets/logo.png";
const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isStiky, setIsSticky] = useState(false);

    //set toggle menu
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }
    useEffect(() => {

        const handleScroll = () => {
            if(window.scrollY > 1000){
                setIsSticky(true);
            }
            else{
                setIsSticky(false);
            }
            window.addEventListener('scroll', handleScroll);


            return()=>{
                window.removeEventListener('scroll', handleScroll);
            }


        }
        
    })


    //navitem array

    const navItems = [
        {name:"Home", path:"home"},
        {name:"About", path:"about"},
        {name:"Blog", path:"blog"},
        {name:"Contact", path:"contact"},
        {name:"FQA", path:"FQA"}
    ]

  return (
    
     <header className='w-full bg-white md:bg-transparent fixed top-0 left-0 z-50 transition-all' id='footer'>
        <nav className={`py-4 lg:px-14 px-4 ${isStiky? "sticky top-0 left-0 right-0 border-b border-white duration-300" :""} `}>
            <div className='flex justify-between items-center gap-8'>
                <a href="" className='text-black h-16 w-16'><img src={Logo} alt="" /></a>
                <ul className="md:flex space-x-12 hidden"> 
                    {navItems.map(({ name, path }) => ( 
                        <li key={path}> 
                        <Link 
                        to={path} 
                        spy={true} 
                        smooth={true} 
                        offset={-100} duration={500} 
                        className="block text-base text-gray-400 cursor-pointer hover:text-blue-500" > {name} </Link> </li> ))} 
                </ul>

                    <div className='space-x12 hidden lg:flex items-center items-center'>
                            <a 
                            href=""
                            className='lg:flex  gap-2 rounded-md text-base text-green-400 px-4 py-2 hover:text-blue-500'
                            > Login</a>
                            <button className='px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-400 during-300 transition-all'>
                                Sign Up
                            </button>

                    </div>
                    {/* mobile menu button */}
                    <div className='md:hidden'>
                            <button className='' onClick={toggleMenu}>
                                {
                                    isMenuOpen ? (<FaXTwitter className='h-8 w-8'/>):(<IoMenu className='h-8 w-8'/>)
                                }
                            </button>
                    </div>

                    {/* mobile menu items */}
                    <div className={`space-y-6  absolute top-20 left-0 w-full bg-white px-4 py-6 md:hidden z-50 ${isMenuOpen ? "block top-0 right-0 left-0" : "hidden"}`}>
                        <ul className="flex flex-col items-center space-y-4 py-6">
                            {navItems.map(({ name, path }) => (
                            <li key={path}>
                                <Link
                                to={path}
                                spy={true}
                                smooth={true}
                                offset={-100}
                                duration={500}
                                className="block px-4 py-2 text-lg font-medium text-gray-800 hover:text-blue-500 hover:bg-blue-100 rounded-lg transition-colors duration-200"
                                >
                                {name}
                                </Link>
                            </li>
                            ))}
                        </ul>
                    </div>
            </div>
        </nav>
     </header>
  )
}

export default Navbar