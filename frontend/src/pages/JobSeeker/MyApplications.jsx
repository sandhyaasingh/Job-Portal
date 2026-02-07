import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { applicationService } from '../../services/applicationService';
import { jobService } from '../../services/jobService';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
    BriefcaseIcon,
    ClockIcon,
    CheckCircleIcon,
    XCircleIcon,
    MapPinIcon
} from '@heroicons/react/24/outline';

const MyApplications = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {
        try {
            const data = await applicationService.getJobSeekerApplications(user.userId);

            // Fetch job details for each application
            const applicationsWithJobs = await Promise.all(
                data.map(async (app) => {
                    try {
                        const job = await jobService.getJobById(app.jobId);
                        return { ...app, job };
                    } catch (error) {
                        console.error(`Error loading job ${app.jobId}:`, error);
                        return { ...app, job: null };
                    }
                })
            );

            setApplications(applicationsWithJobs);
        } catch (error) {
            console.error('Error loading applications:', error);
            toast.error('Failed to load applications');
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            SUBMITTED: { color: 'badge-blue', icon: ClockIcon, text: 'Submitted' },
            UNDER_REVIEW: { color: 'badge-yellow', icon: ClockIcon, text: 'Under Review' },
            SHORTLISTED: { color: 'badge-green', icon: CheckCircleIcon, text: 'Shortlisted' },
            REJECTED: { color: 'badge-red', icon: XCircleIcon, text: 'Rejected' },
            ACCEPTED: { color: 'badge-green', icon: CheckCircleIcon, text: 'Accepted' },
            WITHDRAWN: { color: 'badge-gray', icon: XCircleIcon, text: 'Withdrawn' }
        };

        const config = statusConfig[status] || statusConfig.SUBMITTED;
        const Icon = config.icon;

        return (
            <span className={`badge ${config.color} flex items-center gap-1`}>
                <Icon className="h-4 w-4" />
                {config.text}
            </span>
        );
    };

    const handleViewJob = (jobId) => {
        navigate(`/jobs/${jobId}`);
    };

    const handleWithdraw = async (applicationId) => {
        if (!window.confirm('Are you sure you want to withdraw this application?')) {
            return;
        }

        try {
            await applicationService.withdrawApplication(applicationId);
            toast.success('Application withdrawn successfully');
            loadApplications();
        } catch (error) {
            console.error('Error withdrawing application:', error);
            toast.error('Failed to withdraw application');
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
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900">My Applications</h1>
                        <p className="text-gray-600 mt-2">
                            Track all your job applications in one place
                        </p>
                    </div>

                    {applications.length === 0 ? (
                        <div className="card text-center py-12">
                            <BriefcaseIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                                No Applications Yet
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Start applying for jobs to see your applications here
                            </p>
                            <button
                                onClick={() => navigate('/search')}
                                className="btn-primary"
                            >
                                Browse Jobs
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {applications.map((application) => (
                                <motion.div
                                    key={application.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="card hover:shadow-lg transition-shadow"
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                                        {application.job?.title || 'Job Title Not Available'}
                                                    </h3>
                                                    {application.job && (
                                                        <div className="flex flex-wrap gap-3 text-gray-600">
                                                            {application.job.companyName && (
                                                                <span className="flex items-center gap-1">
                                                                    <BriefcaseIcon className="h-4 w-4" />
                                                                    {application.job.companyName}
                                                                </span>
                                                            )}
                                                            <span className="flex items-center gap-1">
                                                                <MapPinIcon className="h-4 w-4" />
                                                                {application.job.location}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                                {getStatusBadge(application.status)}
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                                                <div>
                                                    <span className="font-semibold">Applied:</span>{' '}
                                                    {new Date(application.appliedDate).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </div>
                                                <div>
                                                    <span className="font-semibold">Last Updated:</span>{' '}
                                                    {new Date(application.lastUpdated).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </div>
                                            </div>

                                            {application.coverLetter && (
                                                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                                                    <p className="text-sm font-semibold text-gray-700 mb-2">
                                                        Cover Letter:
                                                    </p>
                                                    <p className="text-gray-600 text-sm whitespace-pre-line line-clamp-3">
                                                        {application.coverLetter}
                                                    </p>
                                                </div>
                                            )}

                                            {application.notes && (
                                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                                                    <p className="text-sm font-semibold text-blue-900 mb-2">
                                                        Employer Notes:
                                                    </p>
                                                    <p className="text-blue-800 text-sm">
                                                        {application.notes}
                                                    </p>
                                                </div>
                                            )}

                                            <div className="flex gap-3 mt-4">
                                                <button
                                                    onClick={() => handleViewJob(application.jobId)}
                                                    className="btn-secondary text-sm"
                                                >
                                                    View Job Details
                                                </button>
                                                {application.status === 'SUBMITTED' && (
                                                    <button
                                                        onClick={() => handleWithdraw(application.id)}
                                                        className="btn-secondary text-sm text-red-600 hover:bg-red-50"
                                                    >
                                                        Withdraw Application
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default MyApplications;
