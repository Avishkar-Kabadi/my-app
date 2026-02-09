"use client"
import React from 'react';
import { useRouter } from 'next/navigation';
import { showToast } from 'nextjs-toast-notify';
import { validate } from '@/lib/validations';


const AuthComponent = () => {
    const [register, setRegister] = React.useState(false);
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [confirmPassword, setConfirmPassword] = React.useState("");
    const [loading, setLoading] = React.useState(false);
    const router = useRouter();


    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);


        const type = register ? "register" : "login";

        // Validations
        const isValid = register
            ? validate(name, email, password, confirmPassword, type)
            : validate("", email, password, "", type);

        if (isValid) {
            showToast.error(isValid, {
                duration: 2000,
                position: "bottom-right",
                transition: "bounceIn",
                icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
                sound: true,
                progress: true,
            });
            setLoading(false);
            return;
        }

        // Payload        
        const payload = register
            ? { name, email, password, type: "register" }
            : { email, password, type: "login" };



        try {
            const res = await fetch("/api/auth/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await res.json();

            if (data.status != 200) {
                showToast.error(data.error || 'Something went wrong!', {
                    duration: 2000,
                    position: "bottom-right",
                    transition: "bounceIn",
                    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
                    sound: true,
                    progress: true
                })

            } else {
                showToast.success(data.message || `Welcome to My App, ${data.user.name}`, {
                    duration: 3000,
                    position: "bottom-right",
                    transition: "bounceIn",
                    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
                    sound: true,
                    progress: true
                });
                router.push('/');
            }
        } catch (error: any) {
            showToast.error(error || 'Something went wrong!', {
                duration: 3000,
                position: "bottom-right",
                transition: "bounceIn",
                icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
                sound: true,
                progress: true
            })
        } finally {
            setLoading(false);
            setName("");
            setEmail("");
            setPassword("");

        }
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <div className='bg-white border-b border-slate-100 sticky top-0 z-50'>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        {/* Logo */}
                        <div className="shrink-0 flex items-center">
                            <h1 className="text-xl font-bold text-indigo-600 tracking-tight">
                                My App
                            </h1>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex min-h-[calc(100vh-64px)] w-full justify-center items-center p-4">
                <form
                    onSubmit={handleSubmit}
                    className="w-full max-w-md flex flex-col bg-white p-8 gap-6 rounded-2xl shadow-xl shadow-slate-200 border border-slate-100"
                >
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-slate-800">
                            {register ? "Create Account" : "Welcome Back"}
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                            {register ? "Join our community today" : "Log in to manage your account"}
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        {register && (
                            <input
                                type="text"
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border border-slate-200 rounded-lg text-slate-900 h-11 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            />
                        )}
                        <input
                            type="email"
                            placeholder="Email"

                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-slate-200 rounded-lg text-slate-900 h-11 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                        <input
                            type="password"
                            placeholder="Password"

                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-slate-200 rounded-lg text-slate-900 h-11 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />

                        {register && (
                            <input
                                type="password"
                                placeholder="Confirm Password"

                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full border border-slate-200 rounded-lg text-slate-900 h-11 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            />
                        )}
                    </div>

                    <button
                        type='submit'
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3 rounded-lg shadow-lg shadow-indigo-200 transition-colors duration-200"
                    >
                        {loading ? "Processing..." : (register ? "Register" : "Log In")}
                    </button>

                    <div className="text-center text-sm">
                        <p className="text-slate-500">
                            {register ? "Already have an account?" : "Don't have an account?"}
                            <button
                                type="button"
                                className="text-indigo-600 font-semibold ml-1 hover:underline underline-offset-4"
                                onClick={() => setRegister(!register)}
                            >
                                {register ? "Log In" : "Register Now"}
                            </button>
                        </p>
                    </div>
                </form>
            </div>
        </div >
    );
};

export default AuthComponent;