import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { jobService } from '../services/jobService';

const Home = () => {
    const navigate = useNavigate();
    const { isAuthenticated, isJobSeeker, isEmployer } = useAuth();
    const [searchKeyword, setSearchKeyword] = useState('');
    const [featuredJobs, setFeaturedJobs] = useState([]);

    useEffect(() => {
        loadFeaturedJobs();
    }, []);

    const loadFeaturedJobs = async () => {
        try {
            const jobs = await jobService.getActiveJobs();
            setFeaturedJobs(jobs.slice(0, 6)); // Show first 6
        } catch (error) {
            console.error('Error loading jobs:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/search?keyword=${searchKeyword}`);
    };

    const categories = [
        { name: 'Design', icon: '🎨', count: '126+' },
        { name: 'Development', icon: '💻', count: '245+' },
        { name: 'Research', icon: '🔬', count: '89+' },
        { name: 'Gaming', icon: '🎮', count: '156+' },
        { name: 'Marketing', icon: '📢', count: '198+' },
        { name: 'Finance', icon: '💰', count: '167+' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-10"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                                Find <span className="text-primary-200">Remote</span>
                                <br />
                                Job in <span className="text-primary-200">Worldwide</span>
                            </h1>
                            <p className="text-xl text-primary-100 mb-8">
                                Work remotely to companies in worldwide
                            </p>

                            {/* Search Bar */}
                            <form onSubmit={handleSearch} className="flex gap-2 bg-white rounded-lg p-2 shadow-2xl">
                                <input
                                    type="text"
                                    placeholder="Search for job title"
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    className="flex-1 px-4 py-3 text-gray-900 focus:outline-none rounded-lg"
                                />
                                <button type="submit" className="btn-primary">
                                    Search
                                </button>
                            </form>

                            {/* Quick Tags */}
                            <div className="mt-6 flex flex-wrap gap-2">
                                {['Front-End', 'Back-End', 'Designer'].map((tag) => (
                                    <span key={tag} className="px-4 py-2 bg-primary-500 bg-opacity-30 rounded-full text-sm">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Illustration */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="hidden md:block"
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary-300 opacity-20 rounded-full blur-3xl"></div>
                                <svg className="w-full h-auto" viewBox="0 0 500 400" fill="none">
                                    {/* Simplified illustration */}
                                    <circle cx="250" cy="200" r="150" fill="#E0E7FF" opacity="0.3" />
                                    <rect x="150" y="150" width="200" height="30" rx="15" fill="#DBEAFE" />
                                    <rect x="150" y="200" width="150" height="20" rx="10" fill="#BFDBFE" />
                                    <circle cx="420" cy="100" r="30" fill="#93C5FD" />
                                    <circle cx="80" cy="300" r="40" fill="#60A5FA" />
                                </svg>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Categories</h2>
                    <p className="text-gray-600">Browse jobs by category</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="card text-center cursor-pointer hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="text-5xl mb-4">{category.icon}</div>
                            <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                            <p className="text-sm text-gray-600">{category.count} jobs</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Jobs */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-50">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-2">Featured Jobs</h2>
                        <p className="text-gray-600">Find your dream job</p>
                    </div>
                    <Link to="/search" className="text-primary-600 font-semibold hover:text-primary-700">
                        View All →
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredJobs.map((job, index) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="job-card"
                            onClick={() => navigate(`/jobs/${job.id}`)}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center">
                                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-2xl">
                                        💼
                                    </div>
                                    <div className="ml-3">
                                        <h3 className="font-bold text-gray-900">{job.title}</h3>
                                        <p className="text-sm text-gray-600">{job.company}</p>
                                    </div>
                                </div>
                                <span className="badge badge-blue">{job.jobType || 'FULL_TIME'}</span>
                            </div>

                            <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                                {job.description}
                            </p>

                            <div className="flex items-center justify-between text-sm text-gray-600">
                                <span>📍 {job.location || 'Remote'}</span>
                                <span className="font-semibold text-primary-600">
                                    ${job.salaryRangeMin || '50k'} - ${job.salaryRangeMax || '80k'}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-20">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Ready to Find Your Dream Job?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8">
                        Join thousands of job seekers finding their perfect match
                    </p>
                    <div className="flex justify-center gap-4">
                        {!isAuthenticated && (
                            <>
                                <Link to="/signup" className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl">
                                    Get Started
                                </Link>
                                <Link to="/login" className="px-8 py-4 bg-primary-800 text-white rounded-lg font-semibold hover:bg-primary-900 transition-colors">
                                    Sign In
                                </Link>
                            </>
                        )}
                        {isJobSeeker && (
                            <Link to="/jobseeker/search" className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl">
                                Browse Jobs
                            </Link>
                        )}
                        {isEmployer && (
                            <Link to="/employer/post-job" className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl">
                                Post a Job
                            </Link>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
