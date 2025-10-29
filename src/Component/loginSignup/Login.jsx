import React, { useState } from 'react';
import Navbar from '../Navbar';
import { Link, useNavigate } from 'react-router';
import ElectricBorder from '../Animation/ElectricBorder';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../../Firebase/firebase.init';

const Login = () => {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // 🔹 Google provider
  const googleProvider = new GoogleAuthProvider();

  // 🔹 Email & Password login
  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log('User logged in:', userCredential.user);
      setError('');
      navigate('/'); // redirect after login
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  // 🔹 Google login
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log('Google User:', result.user);
      setError('');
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
        <div className='flex justify-center items-center min-h-[calc(100vh-80px)] px-4 py-6'>
          <ElectricBorder
            color="#80aaff"
            speed={0.5}
            chaos={0.3}
            thickness={3}
            style={{ borderRadius: 16 }}
          >
            <div className="w-full max-w-sm bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
              <h1 className='text-3xl font-bold mb-6 text-center text-white'>
                Login Your Account
              </h1>

              {/* 🔹 Error Message */}
              {error && (
                <p className='text-red-400 text-sm text-center bg-red-900/20 py-2 rounded-lg'>
                  {error}
                </p>
              )}

              {/* 🔹 Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-gray-300 font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    required
                    name='email'
                    type="email"
                    className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                    placeholder="Enter Your Email Address"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">
                    Password
                  </label>
                  <input
                    required
                    name='password'
                    type="password"
                    className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                    placeholder="Enter Your Password"
                  />
                </div>

                <div className="text-right">
                  <a className="text-blue-400 hover:text-blue-300 text-sm transition-colors cursor-pointer">
                    Forgot password?
                  </a>
                </div>

                <button
                  type='submit'
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-blue-500/50"
                >
                  Login
                </button>

                <p className='text-gray-400 text-center mt-4'>
                  Don't Have An Account?{' '}
                  <Link
                    to="/register"
                    className='text-blue-400 hover:text-blue-300 font-semibold transition-colors'
                  >
                    Register
                  </Link>
                </p>
              </form>

              {/* Google Login */}
              <div className='space-y-3 mt-3'>
                <button
                  onClick={handleGoogleSignIn}
                  className='btn w-full btn-outline btn-primary flex items-center justify-center gap-2 text-sm sm:text-base'
                >
                  <FcGoogle size={20} />
                  <span>Continue with Google</span>
                </button>
              </div>

              {/* Facebook placeholder */}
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

export default Login;
