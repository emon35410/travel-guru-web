import React from 'react';
import Navbar from '../Navbar';
import { Link } from 'react-router';

const Login = () => {
    return (
        <div className='min-h-screen bg-white'>
            <header>
                <Navbar lightMode={true} /> {/* ✅ Pass lightMode prop */}
            </header>
            <main>
                <div className='flex justify-center items-center md:min-h-screen'>
                    <div className="card  bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                        <div className="card-body ">
                            <h1 className='text-2xl font-semibold my-2 text-center'>Login Your Account</h1>
                            <form onSubmit="">
                                <fieldset className="fieldset">
                                    {/* Email */}
                                    <label className=" font-semibold">Email Address</label>
                                    <input required name='email' type="email" className="input" placeholder="Enter Your Email Address" />
                                    {/* Password */}
                                    <label className="font-semibold">Password</label>
                                    <input required name='password' type="password" className="input" placeholder="Password" />
                                    <div><a className="link link-hover">Forgot password?</a></div>
                                    {
                                          <p className='text-red-600'>Emon</p>
                                    }
                                    <button type='submit' className="btn btn-neutral mt-4">Login</button>
                                    <p className='text-[#706F6F] text-center mt-2 font-semibold'>Dont’t Have An Account ?<Link to="/register" className='text-[#F75B5F]'>Register</Link></p>
                                </fieldset>
                            </form>

                        </div>
                    </div>
                </div>
            </main>

        </div>
    );
};

export default Login;