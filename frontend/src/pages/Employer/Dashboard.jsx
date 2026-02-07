import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { profileService } from '../../services/profileService';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { motion } from 'framer-motion';

const EmployerDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            // Load employer profile
            try {
                const profileData = await profileService.getEmployerProfile(user.userId);
                setProfile(profileData);
            } catch (error) {
                console.log('No profile yet');
            }

            // Load posted jobs
            const postedJobs = await jobService.getEmployerJobs(user.userId);

            // Fetch application counts for each job
            const jobsWithApplications = await Promise.all(
                postedJobs.map(async (job) => {
                    try {
                        const applications = await applicationService.getJobApplications(job.id);
                        return { ...job, applicationCount: applications.length };
                    } catch (error) {
                        console.error(`Error loading applications for job ${job.id}:`, error);
                        return { ...job, applicationCount: 0 };
                    }
                })
            );

            setJobs(jobsWithApplications);
        } catch (error) {
            console.error('Error loading dashboard:', error);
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

    const activeJobs = jobs.filter(j => j.status === 'ACTIVE').length;
    const totalApplications = jobs.reduce((sum, job) => sum + (job.applicationCount || 0), 0);

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Welcome Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white mb-8 shadow-xl"
                >
                    <h1 className="text-3xl font-bold mb-2">Welcome, {profile?.companyName || user.email}!</h1>
                    <p className="text-primary-100">Manage your job postings and find the perfect candidates</p>
                </motion.div>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="card"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Total Jobs Posted</p>
                                <p className="text-3xl font-bold text-gray-900">{jobs.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">💼</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="card"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Active Jobs</p>
                                <p className="text-3xl font-bold text-gray-900">{activeJobs}</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">✓</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="card cursor-pointer hover:shadow-lg transition-shadow"
                        onClick={() => navigate('/employer/applications')}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Total Applications</p>
                                <p className="text-3xl font-bold text-gray-900">{totalApplications}</p>
                            </div>
                            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📄</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="card"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Hired</p>
                                <p className="text-3xl font-bold text-gray-900">0</p>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">🎉</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Profile Completion Alert */}
                {!profile && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mb-8"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-yellow-800 mb-1">Complete Your Company Profile</h3>
                                <p className="text-yellow-700 text-sm">Attract top talent by showcasing your company</p>
                            </div>
                            <Link to="/employer/profile" className="btn-primary">
                                Complete Profile
                            </Link>
                        </div>
                    </motion.div>
                )}

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Posted Jobs */}
                    <div className="lg:col-span-2">
                        <div className="card">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Your Job Postings</h2>
                                <Link to="/employer/jobs" className="text-primary-600 font-semibold hover:text-primary-700">
                                    View All
                                </Link>
                            </div>

                            {jobs.length > 0 ? (
                                <div className="space-y-4">
                                    {jobs.slice(0, 5).map((job) => (
                                        <div
                                            key={job.id}
                                            className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors cursor-pointer"
                                            onClick={() => navigate(`/jobs/${job.id}`)}
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                                                    <p className="text-sm text-gray-600">{job.location} • {job.jobType}</p>
                                                </div>
                                                <span className={`badge ${job.status === 'ACTIVE' ? 'badge-green' :
                                                    job.status === 'CLOSED' ? 'badge-red' :
                                                        'badge-yellow'
                                                    }`}>
                                                    {job.status}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-600">
                                                {job.applicationCount || 0} application{job.applicationCount !== 1 ? 's' : ''} • Posted {new Date(job.postedDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-gray-600 mb-4">You haven't posted any jobs yet</p>
                                    <Link to="/employer/post-job" className="btn-primary">
                                        Post Your First Job
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="space-y-6">
                        <div className="card">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                            <div className="space-y-3">
                                <Link to="/employer/post-job" className="block w-full btn-primary text-center">
                                    Post New Job
                                </Link>
                                <Link to="/employer/profile" className="block w-full btn-secondary text-center">
                                    Edit Company Profile
                                </Link>
                                <Link to="/employer/jobs" className="block w-full btn-secondary text-center">
                                    Manage Jobs
                                </Link>
                            </div>
                        </div>

                        {/* Tips */}
                        <div className="card bg-gradient-to-br from-primary-50 to-primary-100">
                            <h3 className="font-semibold text-gray-900 mb-3">💡 Pro Tip</h3>
                            <p className="text-sm text-gray-700">
                                Complete job descriptions with clear requirements attract 3x more qualified candidates!
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployerDashboard;
