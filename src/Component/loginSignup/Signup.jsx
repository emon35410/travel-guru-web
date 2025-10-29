import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router'; // ✅ fixed react-router-dom import
import Navbar from '../Navbar';
import ElectricBorder from '../Animation/ElectricBorder';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';

import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../Firebase/firebase.init';

const Signup = () => {
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // 🔹 Google provider
    const googleProvider = new GoogleAuthProvider();

    // 🔹 Handle Email/Password registration
    const handleSignup = async (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        try {
            // Create user
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Update profile with name & photo
            await updateProfile(user, {
                displayName: name,
                photoURL: photo,
            });

            console.log('User Registered:', user);
            setError('');
            form.reset();
            navigate('/'); // redirect after signup
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    // 🔹 Handle Google sign-in
    const handleGoogleSignIn = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            console.log('Google User:', user);
            navigate('/');
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'>
            <header>
                <Navbar lightMode={false} />
            </header>
            <main>
                <div className='flex justify-center items-center px-5 py-10'>
                    <ElectricBorder
                        color="#80aaff"
                        speed={0.5}
                        chaos={0.3}
                        thickness={3}
                        style={{ borderRadius: 10 }}
                    >
                        <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-6">
                            <h1 className='text-3xl font-bold mb-6 text-center text-white'>
                                Register Your Account
                            </h1>

                            {/* 🔸 Error Message */}
                            {error && (
                                <p className='text-red-400 text-center mb-4'>{error}</p>
                            )}

                            {/* 🔸 Form */}
                            <form onSubmit={handleSignup} className="space-y-5">
                                {/* Name */}
                                <div>
                                    <label className="block text-gray-300 font-semibold mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        name='name'
                                        required
                                        type="text"
                                        className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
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
                                        className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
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
                                        className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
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
                                        className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                                        placeholder="Enter Your Password"
                                    />
                                </div>

                                {/* Submit */}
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

                            {/* Google */}
                            <div className='space-y-3 mt-3'>
                                <button
                                    onClick={handleGoogleSignIn}
                                    className='btn w-full btn-outline btn-primary flex items-center justify-center gap-2 text-sm sm:text-base'
                                >
                                    <FcGoogle size={20} />
                                    <span>Continue with Google</span>
                                </button>
                            </div>

                            {/* Facebook (placeholder for future) */}
                            <div className='space-y-3 mt-3'>
                                <button
                                    disabled
                                    className='btn w-full btn-outline btn-primary flex items-center justify-center gap-2 text-sm sm:text-base opacity-50 cursor-not-allowed'
                                >
                                    <FaFacebook size={20} />
                                    <span>Continue with Facebook (Coming Soon)</span>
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
