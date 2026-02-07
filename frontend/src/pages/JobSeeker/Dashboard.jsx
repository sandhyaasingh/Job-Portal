import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { profileService } from '../../services/profileService';
import { applicationService } from '../../services/applicationService';
import { jobService } from '../../services/jobService';
import { motion } from 'framer-motion';

const JobSeekerDashboard = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [applications, setApplications] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            // Load profile
            try {
                const profileData = await profileService.getJobSeekerProfile(user.userId);
                setProfile(profileData);
            } catch (error) {
                console.log('No profile yet');
            }

            // Load applications
            const apps = await applicationService.getJobSeekerApplications(user.userId);
            setApplications(apps.slice(0, 5)); // Show latest 5

            // Load saved jobs
            const saved = await jobService.getSavedJobs(user.userId);
            setSavedJobs(saved.slice(0, 4)); // Show 4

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

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Welcome Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white mb-8 shadow-xl"
                >
                    <h1 className="text-3xl font-bold mb-2">Welcome back, {profile?.fullName || user.email}!</h1>
                    <p className="text-primary-100">Here's what's happening with your job search</p>
                </motion.div>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="card"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Total Applications</p>
                                <p className="text-3xl font-bold text-gray-900">{applications.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📝</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="card"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Saved Jobs</p>
                                <p className="text-3xl font-bold text-gray-900">{savedJobs.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">⭐</span>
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
                                <p className="text-gray-600 text-sm">Profile Completion</p>
                                <p className="text-3xl font-bold text-gray-900">{profile ? '100' : '20'}%</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">✓</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="card"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Interviews</p>
                                <p className="text-3xl font-bold text-gray-900">0</p>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">🎤</span>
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
                                <h3 className="text-lg font-semibold text-yellow-800 mb-1">Complete Your Profile</h3>
                                <p className="text-yellow-700 text-sm">Stand out to employers by completing your profile</p>
                            </div>
                            <Link to="/jobseeker/profile" className="btn-primary">
                                Complete Profile
                            </Link>
                        </div>
                    </motion.div>
                )}

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Recent Applications */}
                    <div className="lg:col-span-2">
                        <div className="card">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Recent Applications</h2>
                                <Link to="/jobseeker/applications" className="text-primary-600 font-semibold hover:text-primary-700">
                                    View All
                                </Link>
                            </div>

                            {applications.length > 0 ? (
                                <div className="space-y-4">
                                    {applications.map((app) => (
                                        <div key={app.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">{app.jobTitle || 'Job Application'}</h3>
                                                    <p className="text-sm text-gray-600">Applied {new Date(app.appliedDate).toLocaleDateString()}</p>
                                                </div>
                                                <span className={`badge ${app.status === 'ACCEPTED' ? 'badge-green' :
                                                        app.status === 'REJECTED' ? 'badge-red' :
                                                            app.status === 'INTERVIEW_SCHEDULED' ? 'badge-blue' :
                                                                'badge-yellow'
                                                    }`}>
                                                    {app.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-gray-600 mb-4">You haven't applied to any jobs yet</p>
                                    <Link to="/search" className="btn-primary">
                                        Browse Jobs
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
                                <Link to="/search" className="block w-full btn-primary text-center">
                                    Browse Jobs
                                </Link>
                                <Link to="/jobseeker/profile" className="block w-full btn-secondary text-center">
                                    Edit Profile
                                </Link>
                                <Link to="/jobseeker/resume" className="block w-full btn-secondary text-center">
                                    Upload Resume
                                </Link>
                            </div>
                        </div>

                        {/* Saved Jobs */}
                        <div className="card">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Saved Jobs</h2>
                            {savedJobs.length > 0 ? (
                                <div className="space-y-3">
                                    {savedJobs.map((job) => (
                                        <div key={job.id} className="text-sm">
                                            <p className="font-semibold text-gray-900">{job.title}</p>
                                            <p className="text-gray-600">{job.company}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-600 text-sm">No saved jobs yet</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobSeekerDashboard;
