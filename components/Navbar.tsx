"use client"; // Required for useState in Next.js App Router
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { showToast } from 'nextjs-toast-notify';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    const handleLogout = async () => {
        try {
            const res = await fetch('/api/auth/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ type: 'logout' })
            });

            const data = await res.json();
            if (data.status != 200) {
                showToast.error(data.error || 'Something went wrong', {
                    duration: 3000,
                    position: "bottom-right",
                    transition: "bounceIn",
                    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
                    sound: true,
                    progress: true
                })
            } else {
                router.push('/');
                showToast.success(data.message || 'Logout successfully!', {
                    duration: 3000,
                    position: "bottom-right",
                    transition: "bounceIn",
                    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
                    sound: true,
                    progress: true
                })

            }

        } catch (error) {

        }
    }

    return (
        <nav className="bg-white shadow border-b border-slate-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <img className='h-10 ' src="./logo.png" alt="" />
                    <div className="shrink-0 flex items-center">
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
                            <button onClick={() => handleLogout()} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all">
                                Logout
                            </button>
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
                        <button onClick={() => handleLogout()} className="bg-red-600 text-white px-4 py-2 w-1/4   rounded-lg hover:bg-red-700 transition-all">
                            Logout
                        </button>
                    </ul>
                </div>
            )}
        </nav>
    );
}