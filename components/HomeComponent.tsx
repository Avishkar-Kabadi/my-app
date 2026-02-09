import React from 'react';
import Navbar from './Navbar';

const HomeComponent = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />

            <div className="flex min-h-[calc(100vh-64px)] w-full justify-center items-center p-4">

                <form
                    action=""
                    className="w-full max-w-md flex flex-col bg-white p-8 gap-6 rounded-2xl shadow-xl shadow-slate-200 border border-slate-100"
                >
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-slate-800">Create Account</h2>
                        <p className="text-slate-500 text-sm mt-1">Join our community today</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full border border-slate-200 rounded-lg text-slate-900 h-11 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full border border-slate-200 rounded-lg text-slate-900 h-11 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full border border-slate-200 rounded-lg text-slate-900 h-11 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                    </div>

                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-indigo-200 transition-colors duration-200">
                        Register
                    </button>

                    <p className="text-center text-xs text-slate-400">
                        By signing up, you agree to our Terms & Conditions.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default HomeComponent;