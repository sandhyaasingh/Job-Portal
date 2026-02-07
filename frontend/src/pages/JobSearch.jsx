import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import { motion } from 'framer-motion';
import { MagnifyingGlassIcon, MapPinIcon, BriefcaseIcon } from '@heroicons/react/24/outline';

const JobSearch = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [location, setLocation] = useState('');
    const [jobType, setJobType] = useState('');

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {
        try {
            const data = await jobService.getActiveJobs();
            setJobs(data);
        } catch (error) {
            console.error('Error loading jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const searchData = {
                keyword: searchTerm,
                location: location,
                jobType: jobType
            };
            const data = await jobService.searchJobs(searchData);
            setJobs(data);
        } catch (error) {
            console.error('Error searching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Search Section */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6">Find Your Dream Job</h1>
                    <form onSubmit={handleSearch} className="space-y-4">
                        <div className="grid md:grid-cols-4 gap-4">
                            <div className="md:col-span-2">
                                <div className="relative">
                                    <MagnifyingGlassIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Job title, keywords, or company"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="input pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="relative">
                                    <MapPinIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Location"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="input pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <select
                                    value={jobType}
                                    onChange={(e) => setJobType(e.target.value)}
                                    className="input"
                                >
                                    <option value="">All Types</option>
                                    <option value="FULL_TIME">Full Time</option>
                                    <option value="PART_TIME">Part Time</option>
                                    <option value="CONTRACT">Contract</option>
                                    <option value="INTERNSHIP">Internship</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="btn-primary w-full md:w-auto">
                            Search Jobs
                        </button>
                    </form>
                </div>

                {/* Results */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                        {jobs.length} {jobs.length === 1 ? 'Job' : 'Jobs'} Found
                    </h2>
                </div>

                {/* Job Listings */}
                <div className="space-y-4">
                    {jobs.length > 0 ? (
                        jobs.map((job, index) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="card hover:shadow-xl transition-shadow cursor-pointer"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                                            <span className="flex items-center gap-1">
                                                <BriefcaseIcon className="h-4 w-4" />
                                                {job.companyName || 'Company'}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPinIcon className="h-4 w-4" />
                                                {job.location}
                                            </span>
                                        </div>
                                        <p className="text-gray-700 mb-4 line-clamp-2">
                                            {job.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            <span className="badge badge-blue">{job.jobType?.replace('_', ' ')}</span>
                                            <span className="badge badge-green">{job.experienceLevel?.replace('_', ' ')}</span>
                                            {job.salaryRange && (
                                                <span className="badge badge-yellow">{job.salaryRange}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="ml-6">
                                        <Link
                                            to={`/jobs/${job.id}`}
                                            className="btn-primary"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="card text-center py-12">
                            <p className="text-gray-600 text-lg">No jobs found matching your criteria</p>
                            <button onClick={loadJobs} className="btn-primary mt-4">
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobSearch;
