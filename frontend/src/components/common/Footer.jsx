import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">JobPortal</h3>
                        <p className="text-sm text-gray-400">
                            Connect talented professionals with great companies worldwide.
                        </p>
                    </div>

                    {/* For Job Seekers */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">For Job Seekers</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/search" className="hover:text-primary-400">Browse Jobs</Link></li>
                            <li><Link to="/signup" className="hover:text-primary-400">Create Account</Link></li>
                            <li><Link to="/jobseeker/dashboard" className="hover:text-primary-400">Dashboard</Link></li>
                        </ul>
                    </div>

                    {/* For Employers */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">For Employers</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/employer/post-job" className="hover:text-primary-400">Post a Job</Link></li>
                            <li><Link to="/signup" className="hover:text-primary-400">Create Account</Link></li>
                            <li><Link to="/employer/dashboard" className="hover:text-primary-400">Dashboard</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/about" className="hover:text-primary-400">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-primary-400">Contact</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary-400">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
