import React from 'react';
import logo from "../assets/Group 1330.png";
import { Link, NavLink } from 'react-router';
import { AiOutlineSearch } from 'react-icons/ai';

const Navbar = () => {
    const links = (
        <>
            <li><NavLink className="hover:text-blue-500">News</NavLink></li>
            <li><NavLink className="hover:text-blue-500">Destination</NavLink></li>
            <li><NavLink className="hover:text-blue-500">Blog</NavLink></li>
            <li><NavLink className="hover:text-blue-500">Contact</NavLink></li>
        </>
    );

    return (
        <nav className="flex flex-wrap items-center justify-between mx-3 md:w-11/12 md:mx-auto">
            {/* Logo */}
            <Link to="/">
                <div className="mt-7 hover:cursor-pointer">
                    <img src={logo} alt="Logo" className="h-10 md:h-12" />
                </div></Link>


            <div className="relative flex items-center mt-4 md:mt-7 w-full md:w-auto order-3 md:order-none">
                <input
                    type="text"
                    placeholder="Search your Destination..."
                    className="input w-full md:w-[340px] bg-transparent border border-white placeholder-white text-white pl-10 py-2 rounded-md"
                />
                <button className="text-white absolute left-3 hover:text-gray-300">
                    <AiOutlineSearch size={20} />
                </button>
            </div>


            <div className="text-white mt-7 md:flex hidden">
                <ul className="flex items-center gap-5">{links}</ul>
            </div>


            <div className="dropdown mt-7 text-white md:hidden">
                <div tabIndex={0} role="button" className="btn btn-ghost">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </div>
                <ul
                    tabIndex={-1}
                    className="menu menu-sm dropdown-content bg-black bg-opacity-70 rounded-box mt-3 p-2 w-40"
                >
                    {links}
                </ul>
            </div>


            <div className="mt-7">
                <Link className="px-4 py-2 rounded-md font-medium hover:bg-blue-600 border-0 bg-[#F9A51A]">
                    Login
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
