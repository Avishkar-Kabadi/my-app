"use client"; // Required for useState in Next.js App Router
import React, { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <h1 className="text-xl font-bold text-indigo-600 tracking-tight">
                            My App
                        </h1>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <ul className="flex flex-row gap-8 items-center text-slate-600 font-medium">
                            <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
                            <Link href="/about" className="hover:text-indigo-600 transition-colors">About</Link>
                            <Link href="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
                            <Link href="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all">
                                Get Started
                            </Link>
                        </ul>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-600 hover:text-indigo-600 focus:outline-none"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-slate-100 animate-in slide-in-from-top duration-300">
                    <ul className="flex flex-col gap-4 px-4 py-6 text-slate-600 font-medium">
                        <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
                        <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
                        <Link href="/register" className="text-indigo-600 font-bold" onClick={() => setIsOpen(false)}>
                            Get Started
                        </Link>
                    </ul>
                </div>
            )}
        </nav>
    );
}