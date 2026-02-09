import React from 'react';
import Navbar from './Navbar';

const HomeComponent = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <div className='min-h-[calc(100vh-64px)] bg-white'>Home </div>
        </div>
    );
};

export default HomeComponent;