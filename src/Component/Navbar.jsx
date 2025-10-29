import React, { useEffect, useState } from 'react';
import logo from "../assets/Group 1330.png";
import { Link, NavLink, useNavigate } from 'react-router';
import { AiOutlineSearch } from 'react-icons/ai';
import { auth } from '../Firebase/firebase.init';
import { onAuthStateChanged, signOut } from 'firebase/auth';

const Navbar = ({ lightMode = false }) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    // 🔹 Check login state
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    // 🔹 Logout
    const handleLogout = async () => {
        await signOut(auth);
        navigate('/login');
    };

    const links = (
        <>
            <li><NavLink to="/" className="transition-all inline-block hover:text-blue-500 hover:scale-105 active:scale-95">News</NavLink></li>
            <li><NavLink to="/" className="transition-all inline-block hover:text-blue-500 hover:scale-105 active:scale-95">Destination</NavLink></li>
            <li><NavLink to="/" className="transition-all inline-block hover:text-blue-500 hover:scale-105 active:scale-95">Blog</NavLink></li>
            <li><NavLink to="/" className="transition-all inline-block hover:text-blue-500 hover:scale-105 active:scale-95">Contact</NavLink></li>
        </>
    );

    const textColor = lightMode ? 'text-gray-950' : 'text-white';
    const borderColor = lightMode ? 'border-gray-300' : 'border-white';
    const placeholderColor = lightMode ? 'placeholder-gray-500' : 'placeholder-white';
    const inputBg = lightMode ? 'bg-white' : 'bg-transparent';

    return (
        <nav className={`flex flex-wrap items-center justify-between mx-3 md:w-11/12 md:mx-auto ${textColor}`}>
            {/* Logo */}
            <Link to="/">
                <div className="mt-7 hover:cursor-pointer">
                    <img
                        src={logo}
                        alt="Logo"
                        className={`h-10 md:h-12 transition-all ${lightMode ? 'brightness-0 saturate-100' : ''}`}
                    />
                </div>
            </Link>

            {/* Search */}
            <div className="relative flex items-center mt-4 md:mt-7 w-full md:w-auto order-3 md:order-none">
                <input
                    type="text"
                    placeholder="Search your Destination..."
                    className={`input w-full md:w-[340px] ${inputBg} border ${borderColor} ${placeholderColor} ${textColor} pl-10 py-2 rounded-md`}
                />
                <button className={`${textColor} absolute left-3 hover:text-gray-400`}>
                    <AiOutlineSearch size={20} />
                </button>
            </div>

            {/* Desktop Menu */}
            <div className="mt-7 md:flex hidden">
                <ul className="flex items-center gap-5">{links}</ul>
            </div>

            {/* Mobile Menu */}
            <div className="dropdown mt-7 md:hidden">
                <div tabIndex={0} role="button" className="btn btn-ghost">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </div>
                <ul
                    tabIndex={-1}
                    className="menu menu-sm dropdown-content bg-black bg-opacity-70 rounded-box mt-3 p-2 w-40 text-white"
                >
                    {links}
                </ul>
            </div>

            {/* ✅ Dynamic Login / Logout */}
            <div className="mt-7 flex items-center gap-2">
                {user ? (
                    <>
                        <span className="text-blue-300 font-medium hidden md:inline">{user.displayName || user.email}</span>
                        <button
                            onClick={handleLogout}
                            className="inline-block px-3 py-2 rounded-md font-medium hover:bg-blue-600 border-0 bg-[#F9A51A] text-white transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <Link
                        to="/login"
                        className="inline-block px-3 py-2 rounded-md font-medium hover:bg-blue-600 border-0 bg-[#F9A51A] text-white transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
