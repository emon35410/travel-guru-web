import React from 'react';
import bgimg from "../assets/Rectangle 1.png"
import Navbar from '../Component/Navbar';
import { Outlet } from 'react-router';
import ScrollProvider from '../Component/ScrollProvider';

const Root = () => {
    return (
        <>

            <div
                className="relative  bg-cover bg-center min-h-screen"
                style={{
                    backgroundImage:
                        `url(${bgimg})`,
                }}
            >
                <ScrollProvider>
                    <div className="absolute inset-0 bg-black opacity-50"></div>
                    <header className='relative z-10'>
                        <Navbar></Navbar>

                    </header>
                    <div className="absolute inset-0 bg-black opacity-40 "></div>

                    <main className='relative z-20'>
                        <Outlet></Outlet>
                    </main>
                </ScrollProvider>

            </div>
        </>

    );
};

export default Root;