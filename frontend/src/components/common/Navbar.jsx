import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated, isJobSeeker, isEmployer, logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">JP</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">JobPortal</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                            Home
                        </Link>
                        <Link to="/search" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                            Find Jobs
                        </Link>

                        {isAuthenticated ? (
                            <>
                                {isJobSeeker && (
                                    <>
                                        <Link to="/jobseeker/dashboard" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                                            Dashboard
                                        </Link>
                                        <Link to="/jobseeker/applications" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                                            My Applications
                                        </Link>
                                        <Link to="/jobseeker/notifications" className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                                            </svg>
                                            Notifications
                                        </Link>
                                    </>
                                )}
                                {isEmployer && (
                                    <>
                                        <Link to="/employer/dashboard" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                                            Dashboard
                                        </Link>
                                        <Link to="/employer/post-job" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                                            Post Job
                                        </Link>
                                    </>
                                )}

                                <div className="flex items-center space-x-4">
                                    <span className="text-sm text-gray-600">{user?.email}</span>
                                    <button
                                        onClick={handleLogout}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                                    Login
                                </Link>
                                <Link to="/signup" className="btn-primary">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button className="text-gray-700">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
