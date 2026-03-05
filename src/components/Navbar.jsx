import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    // Only show anchor links if we are on the homepage
    const isHome = location.pathname === '/';

    const renderLinks = () => (
        <>
            {isHome ? (
                <>
                    <a href="#features" className="text-gray-300 hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">Features</a>
                    <a href="#how-it-works" className="text-gray-300 hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">How It Works</a>
                    <a href="#career-simulation" className="text-gray-300 hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">Career Explorer</a>
                </>
            ) : (
                <Link to="/" className="text-gray-300 hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">Home</Link>
            )}

            <Link to="/login" className="text-gray-300 hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">Login</Link>
            <Link to="/register" className="bg-secondary text-white hover:bg-accent hover:text-primary px-4 py-2 rounded-md text-sm font-bold transition-colors duration-200 shadow-sm ml-2">Sign Up</Link>
        </>
    );

    return (
        <nav className="sticky top-0 z-50 bg-primary shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0 text-2xl font-bold text-white">
                        <Link to="/">OneStop</Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-4">
                            {renderLinks()}
                        </div>
                    </div>
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="bg-[#3A0931] inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-secondary focus:outline-none transition-colors duration-200"
                            aria-expanded={isOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden bg-[#3A0931] pb-4 px-2 pt-2 shadow-inner flex flex-col space-y-2">
                    {renderLinks()}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
