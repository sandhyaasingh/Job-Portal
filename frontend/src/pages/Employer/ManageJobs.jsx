import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { jobService } from '../../services/jobService';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
    PlusIcon,
    MapPinIcon,
    BriefcaseIcon,
    EyeIcon,
    PencilIcon,
    TrashIcon
} from '@heroicons/react/24/outline';

const ManageJobs = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {
        try {
            const data = await jobService.getEmployerJobs(user.userId);
            setJobs(data);
        } catch (error) {
            console.error('Error loading jobs:', error);
            toast.error('Failed to load jobs');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (jobId) => {
        if (!window.confirm('Are you sure you want to delete this job posting?')) {
            return;
        }

        try {
            await jobService.deleteJob(jobId);
            toast.success('Job deleted successfully');
            loadJobs();
        } catch (error) {
            console.error('Error deleting job:', error);
            toast.error('Failed to delete job');
        }
    };

    const getStatusBadge = (status) => {
        const colors = {
            ACTIVE: 'badge-green',
            INACTIVE: 'badge-yellow',
            CLOSED: 'badge-red',
            DRAFT: 'badge-gray'
        };
        return <span className={`badge ${colors[status] || 'badge-blue'}`}>{status}</span>;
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
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900">Manage Jobs</h1>
                            <p className="text-gray-600 mt-2">
                                View and manage all your job postings
                            </p>
                        </div>
                        <button
                            onClick={() => navigate('/employer/post-job')}
                            className="btn-primary flex items-center gap-2"
                        >
                            <PlusIcon className="h-5 w-5" />
                            Post New Job
                        </button>
                    </div>

                    {jobs.length === 0 ? (
                        <div className="card text-center py-12">
                            <BriefcaseIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                                No Jobs Posted Yet
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Start attracting top talent by posting your first job
                            </p>
                            <button
                                onClick={() => navigate('/employer/post-job')}
                                className="btn-primary"
                            >
                                Post Your First Job
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {jobs.map((job) => (
                                <motion.div
                                    key={job.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="card hover:shadow-lg transition-shadow"
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                                        {job.title}
                                                    </h3>
                                                    <div className="flex flex-wrap gap-3 text-gray-600">
                                                        <span className="flex items-center gap-1">
                                                            <MapPinIcon className="h-4 w-4" />
                                                            {job.location}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <BriefcaseIcon className="h-4 w-4" />
                                                            {job.jobType?.replace('_', ' ')}
                                                        </span>
                                                    </div>
                                                </div>
                                                {getStatusBadge(job.status)}
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                                                <div>
                                                    <span className="font-semibold">Posted:</span>{' '}
                                                    {new Date(job.postedDate).toLocaleDateString()}
                                                </div>
                                                {job.expiryDate && (
                                                    <div>
                                                        <span className="font-semibold">Expires:</span>{' '}
                                                        {new Date(job.expiryDate).toLocaleDateString()}
                                                    </div>
                                                )}
                                                {job.numberOfOpenings && (
                                                    <div>
                                                        <span className="font-semibold">Openings:</span>{' '}
                                                        {job.numberOfOpenings}
                                                    </div>
                                                )}
                                            </div>

                                            <p className="text-gray-700 mb-4 line-clamp-2">
                                                {job.description}
                                            </p>

                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => navigate(`/jobs/${job.id}`)}
                                                    className="btn-secondary text-sm flex items-center gap-2"
                                                >
                                                    <EyeIcon className="h-4 w-4" />
                                                    View Details
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/employer/edit-job/${job.id}`)}
                                                    className="btn-secondary text-sm flex items-center gap-2"
                                                >
                                                    <PencilIcon className="h-4 w-4" />
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(job.id)}
                                                    className="btn-secondary text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                                >
                                                    <TrashIcon className="h-4 w-4" />
                                                    Delete
                                                </button>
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

export default ManageJobs;
