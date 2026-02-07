import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jobService } from '../services/jobService';
import { applicationService } from '../services/applicationService';
import ApplicationModal from '../components/common/ApplicationModal';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
    MapPinIcon,
    BriefcaseIcon,
    CurrencyDollarIcon,
    ClockIcon,
    BuildingOfficeIcon
} from '@heroicons/react/24/outline';

const JobDetails = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showApplicationModal, setShowApplicationModal] = useState(false);

    useEffect(() => {
        loadJobDetails();
    }, [jobId]);

    const loadJobDetails = async () => {
        try {
            const data = await jobService.getJobById(jobId);
            setJob(data);
        } catch (error) {
            console.error('Error loading job:', error);
            toast.error('Job not found');
            navigate('/search');
        } finally {
            setLoading(false);
        }
    };

    const handleApply = () => {
        if (!user) {
            toast.error('Please login to apply');
            navigate('/login');
            return;
        }
        if (user.role !== 'JOB_SEEKER') {
            toast.error('Only job seekers can apply for jobs');
            return;
        }
        setShowApplicationModal(true);
    };

    const handleSubmitApplication = async (applicationData) => {
        try {
            await applicationService.submitApplication(applicationData);
            toast.success('Application submitted successfully!');
            setShowApplicationModal(false);
        } catch (error) {
            console.error('Error submitting application:', error);
            toast.error(error.response?.data?.error || 'Failed to submit application');
            throw error;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Job Not Found</h1>
                    <button onClick={() => navigate('/search')} className="btn-primary">
                        Back to Search
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="text-primary-600 hover:text-primary-700 mb-6 flex items-center gap-2"
                >
                    ← Back to Search
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card"
                >
                    {/* Job Header */}
                    <div className="border-b border-gray-200 pb-6 mb-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-3">{job.title}</h1>
                                <div className="flex flex-wrap gap-4 text-gray-600">
                                    {job.companyName && (
                                        <span className="flex items-center gap-2">
                                            <BuildingOfficeIcon className="h-5 w-5" />
                                            {job.companyName}
                                        </span>
                                    )}
                                    <span className="flex items-center gap-2">
                                        <MapPinIcon className="h-5 w-5" />
                                        {job.location}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <ClockIcon className="h-5 w-5" />
                                        Posted {new Date(job.postedDate).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                            {user?.role === 'JOB_SEEKER' && (
                                <button
                                    onClick={handleApply}
                                    className="btn-primary text-lg px-8"
                                >
                                    Apply Now
                                </button>
                            )}
                            {!user && (
                                <button
                                    onClick={() => navigate('/login')}
                                    className="btn-primary text-lg px-8"
                                >
                                    Login to Apply
                                </button>
                            )}
                        </div>

                        {/* Job Meta */}
                        <div className="flex flex-wrap gap-3 mt-6">
                            <span className="badge badge-blue text-base px-4 py-2">
                                {job.jobType?.replace('_', ' ')}
                            </span>
                            <span className="badge badge-green text-base px-4 py-2">
                                {job.experienceLevel?.replace('_', ' ')}
                            </span>
                            {job.salaryRange && (
                                <span className="badge badge-yellow text-base px-4 py-2 flex items-center gap-2">
                                    <CurrencyDollarIcon className="h-5 w-5" />
                                    {job.salaryRange}
                                </span>
                            )}
                            {job.remoteAllowed && (
                                <span className="badge badge-purple text-base px-4 py-2">
                                    Remote Allowed
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Job Description */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Role</h2>
                        <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                            {job.description}
                        </p>
                    </section>

                    {/* Responsibilities */}
                    {job.responsibilities && (
                        <section className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Responsibilities</h2>
                            <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                                {job.responsibilities}
                            </div>
                        </section>
                    )}

                    {/* Requirements */}
                    {job.requirements && (
                        <section className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
                            <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                                {job.requirements}
                            </div>
                        </section>
                    )}

                    {/* Skills */}
                    {job.skillsRequired && (
                        <section className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Required Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {job.skillsRequired.split(',').map((skill, index) => (
                                    <span key={index} className="badge badge-blue">
                                        {skill.trim()}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Benefits */}
                    {job.benefits && (
                        <section className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Benefits</h2>
                            <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                                {job.benefits}
                            </div>
                        </section>
                    )}

                    {/* Additional Info */}
                    <section className="bg-gray-50 rounded-lg p-6 mt-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Additional Information</h2>
                        <div className="grid md:grid-cols-2 gap-4 text-gray-700">
                            {job.category && (
                                <div>
                                    <span className="font-semibold">Category:</span> {job.category}
                                </div>
                            )}
                            {job.industry && (
                                <div>
                                    <span className="font-semibold">Industry:</span> {job.industry}
                                </div>
                            )}
                            {job.numberOfOpenings && (
                                <div>
                                    <span className="font-semibold">Openings:</span> {job.numberOfOpenings}
                                </div>
                            )}
                            {job.expiryDate && (
                                <div>
                                    <span className="font-semibold">Application Deadline:</span>{' '}
                                    {new Date(job.expiryDate).toLocaleDateString()}
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Apply Button (Bottom) */}
                    {user?.role === 'JOB_SEEKER' && (
                        <div className="mt-8 text-center">
                            <button
                                onClick={handleApply}
                                className="btn-primary text-lg px-12 py-4"
                            >
                                Apply for this Position
                            </button>
                        </div>
                    )}
                </motion.div>

                {/* Application Modal */}
                <ApplicationModal
                    isOpen={showApplicationModal}
                    onClose={() => setShowApplicationModal(false)}
                    job={job}
                    onSubmit={handleSubmitApplication}
                />
            </div>
        </div>
    );
};

export default JobDetails;
