import React from 'react';
import { Link } from 'react-router';
import Navbar from '../Navbar';
import ElectricBorder from '../Animation/ElectricBorder';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';

const Signup = () => {
    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'>
            <header>
                <Navbar lightMode={false} />
            </header>
            <main>
                <div className='flex  justify-center items-center  px-5 py-10'>
                    <ElectricBorder
                        color="#80aaff"
                        speed={0.5}
                        chaos={0.3}
                        thickness={3}
                        style={{ borderRadius: 10 }}
                    >
                        <div className="  bg-gray-800/90  backdrop-blur-sm rounded-2xl shadow-2xl  p-6">
                            <h1 className='text-3xl font-bold mb-6 text-center text-white'>
                                Register Your Account
                            </h1>
                            <form onSubmit="" className="space-y-5">
                                {/* Name */}
                                <div>
                                    <label className="block text-gray-300 font-semibold mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        name='name'
                                        required
                                        type="text"
                                        className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 transition-all"
                                        placeholder="Enter Your Name"
                                    />
                                </div>

                                {/* Photo URL */}
                                <div>
                                    <label className="block text-gray-300 font-semibold mb-2">
                                        Photo URL
                                    </label>
                                    <input
                                        name='photo'
                                        required
                                        type="text"
                                        className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 transition-all"
                                        placeholder="Enter Your Photo URL"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-gray-300 font-semibold mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        name='email'
                                        required
                                        type="email"
                                        className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 transition-all"
                                        placeholder="Enter Your Email Address"
                                    />
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="block text-gray-300 font-semibold mb-2">
                                        Password
                                    </label>
                                    <input
                                        name='password'
                                        required
                                        type="password"
                                        className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 transition-all"
                                        placeholder="Enter Your Password"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type='submit'
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-blue-500/50 mt-6"
                                >
                                    Register
                                </button>

                                {/* Login Link */}
                                <p className='text-gray-400 text-center mt-4'>
                                    Already Have an Account?{' '}
                                    <Link
                                        to="/login"
                                        className='text-blue-400 hover:text-blue-300 font-semibold transition-colors'
                                    >
                                        Login
                                    </Link>
                                </p>
                            </form>
                            <div className='space-y-3 mt-3 '>
                                <button onClick="" className='btn w-full btn-outline btn-primary flex items-center justify-center gap-2 text-sm sm:text-base'>
                                    <FcGoogle size={20} />
                                    <span>Continue with Google</span>
                                </button>
                            </div>
                            <div className='space-y-3 mt-3 '>
                                <button onClick="" className='btn w-full btn-outline btn-primary flex items-center justify-center gap-2 text-sm sm:text-base'>
                                    <FaFacebook size={20} />
                                    <span>Continue with Google</span>
                                </button>
                            </div>
                        </div>
                    </ElectricBorder>
                </div>
            </main>
        </div>
    );
};

export default Signup;