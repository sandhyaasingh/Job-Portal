import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { applicationService } from '../../services/applicationService';
import { jobService } from '../../services/jobService';
import { profileService } from '../../services/profileService';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
    UserIcon,
    EnvelopeIcon,
    PhoneIcon,
    DocumentTextIcon,
    BriefcaseIcon,
    CheckCircleIcon,
    XCircleIcon,
    ClockIcon
} from '@heroicons/react/24/outline';

const EmployerApplications = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [applications, setApplications] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedStatus, setSelectedStatus] = useState('ALL');

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {
        try {
            // Get all employer's jobs
            const employerJobs = await jobService.getEmployerJobs(user.userId);
            setJobs(employerJobs);

            // Get applications for all jobs
            const allApplications = await Promise.all(
                employerJobs.map(async (job) => {
                    try {
                        const jobApplications = await applicationService.getJobApplications(job.id);
                        return jobApplications.map(app => ({ ...app, job }));
                    } catch (error) {
                        console.error(`Error loading applications for job ${job.id}:`, error);
                        return [];
                    }
                })
            );

            // Flatten the array
            const flatApplications = allApplications.flat();
            setApplications(flatApplications);
        } catch (error) {
            console.error('Error loading applications:', error);
            toast.error('Failed to load applications');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (applicationId, newStatus, notes = '') => {
        try {
            await applicationService.updateApplicationStatus(applicationId, newStatus, notes);
            toast.success('Application status updated');
            loadApplications();
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update status');
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            SUBMITTED: { color: 'badge-blue', icon: ClockIcon },
            UNDER_REVIEW: { color: 'badge-yellow', icon: ClockIcon },
            SHORTLISTED: { color: 'badge-green', icon: CheckCircleIcon },
            REJECTED: { color: 'badge-red', icon: XCircleIcon },
            ACCEPTED: { color: 'badge-green', icon: CheckCircleIcon }
        };
        const config = statusConfig[status] || statusConfig.SUBMITTED;
        const Icon = config.icon;
        return (
            <span className={`badge ${config.color} flex items-center gap-1`}>
                <Icon className="h-4 w-4" />
                {status?.replace('_', ' ')}
            </span>
        );
    };

    const filteredApplications = selectedStatus === 'ALL'
        ? applications
        : applications.filter(app => app.status === selectedStatus);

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
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900">All Applications</h1>
                        <p className="text-gray-600 mt-2">
                            Review and manage applications from job seekers
                        </p>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex gap-2 mb-6 overflow-x-auto">
                        {['ALL', 'SUBMITTED', 'UNDER_REVIEW', 'SHORTLISTED', 'ACCEPTED', 'REJECTED'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setSelectedStatus(status)}
                                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap ${selectedStatus === status
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {status.replace('_', ' ')}
                                {status === 'ALL' && ` (${applications.length})`}
                                {status !== 'ALL' && ` (${applications.filter(a => a.status === status).length})`}
                            </button>
                        ))}
                    </div>

                    {filteredApplications.length === 0 ? (
                        <div className="card text-center py-12">
                            <BriefcaseIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                                No Applications Yet
                            </h2>
                            <p className="text-gray-600 mb-6">
                                {selectedStatus === 'ALL'
                                    ? 'You haven\'t received any applications yet'
                                    : `No applications with status: ${selectedStatus.replace('_', ' ')}`
                                }
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {filteredApplications.map((application) => (
                                <motion.div
                                    key={application.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="card hover:shadow-lg transition-shadow"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                                                {application.applicantName || 'Applicant'}
                                            </h3>
                                            <p className="text-gray-600">Applied for: <span className="font-semibold">{application.job?.title}</span></p>
                                        </div>
                                        {getStatusBadge(application.status)}
                                    </div>

                                    {/* Applicant Info */}
                                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                                        {application.applicantEmail && (
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                                                <a href={`mailto:${application.applicantEmail}`} className="hover:text-primary-600">
                                                    {application.applicantEmail}
                                                </a>
                                            </div>
                                        )}
                                        {application.applicantPhone && (
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <PhoneIcon className="h-5 w-5 text-gray-400" />
                                                <a href={`tel:${application.applicantPhone}`} className="hover:text-primary-600">
                                                    {application.applicantPhone}
                                                </a>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <ClockIcon className="h-5 w-5 text-gray-400" />
                                            Applied: {new Date(application.appliedDate).toLocaleDateString()}
                                        </div>
                                    </div>

                                    {/* Cover Letter */}
                                    {application.coverLetter && (
                                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                                            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                                <DocumentTextIcon className="h-5 w-5" />
                                                Cover Letter
                                            </h4>
                                            <p className="text-gray-700 whitespace-pre-line">
                                                {application.coverLetter}
                                            </p>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
                                        {application.status === 'SUBMITTED' && (
                                            <>
                                                <button
                                                    onClick={() => handleStatusChange(application.id, 'UNDER_REVIEW')}
                                                    className="btn-secondary text-sm"
                                                >
                                                    Mark Under Review
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(application.id, 'SHORTLISTED')}
                                                    className="btn-secondary text-sm bg-green-50 text-green-700 hover:bg-green-100"
                                                >
                                                    Shortlist
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(application.id, 'REJECTED')}
                                                    className="btn-secondary text-sm text-red-600 hover:bg-red-50"
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        {application.status === 'UNDER_REVIEW' && (
                                            <>
                                                <button
                                                    onClick={() => handleStatusChange(application.id, 'SHORTLISTED')}
                                                    className="btn-secondary text-sm bg-green-50 text-green-700 hover:bg-green-100"
                                                >
                                                    Shortlist
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(application.id, 'REJECTED')}
                                                    className="btn-secondary text-sm text-red-600 hover:bg-red-50"
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        {application.status === 'SHORTLISTED' && (
                                            <button
                                                onClick={() => handleStatusChange(application.id, 'ACCEPTED')}
                                                className="btn-primary text-sm"
                                            >
                                                Accept & Hire
                                            </button>
                                        )}
                                        <button
                                            onClick={() => navigate(`/jobs/${application.job.id}`)}
                                            className="btn-secondary text-sm"
                                        >
                                            View Job Details
                                        </button>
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

export default EmployerApplications;
