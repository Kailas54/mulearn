import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col pt-16 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-[-1] bg-primary">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-highlight/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
            </div>

            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
