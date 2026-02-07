import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { resumeService } from '../../services/resumeService';
import toast from 'react-hot-toast';
import { XMarkIcon } from '@heroicons/react/24/outline';

const ApplicationModal = ({ isOpen, onClose, job, onSubmit }) => {
    const { user } = useAuth();
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        resumeId: '',
        coverLetter: ''
    });

    useEffect(() => {
        if (isOpen && user) {
            loadResumes();
        }
    }, [isOpen, user]);

    const loadResumes = async () => {
        try {
            const data = await resumeService.getUserResumes(user.userId);
            setResumes(data);
            // Auto-select first resume if available
            if (data.length > 0) {
                setFormData(prev => ({ ...prev, resumeId: data[0].id }));
            }
        } catch (error) {
            console.error('Error loading resumes:', error);
            toast.error('Failed to load resumes');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.resumeId) {
            toast.error('Please select a resume');
            return;
        }

        if (!formData.coverLetter.trim()) {
            toast.error('Please write a cover letter');
            return;
        }

        setSubmitting(true);
        try {
            const applicationData = {
                jobId: job.id,
                jobSeekerId: user.userId,
                resumeId: parseInt(formData.resumeId),
                coverLetter: formData.coverLetter.trim()
            };

            await onSubmit(applicationData);

            // Reset form
            setFormData({
                resumeId: resumes.length > 0 ? resumes[0].id : '',
                coverLetter: ''
            });
            onClose();
        } catch (error) {
            console.error('Error submitting application:', error);
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-start p-6 border-b border-gray-200">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Apply for Position</h2>
                        <p className="text-gray-600 mt-1">{job.title}</p>
                        {job.companyName && (
                            <p className="text-sm text-gray-500">{job.companyName}</p>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-500"
                        disabled={submitting}
                    >
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6">
                    {loading ? (
                        <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                            <p className="text-gray-600 mt-4">Loading your resumes...</p>
                        </div>
                    ) : resumes.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-gray-600 mb-4">You don't have any resumes uploaded.</p>
                            <a
                                href="/jobseeker/resume"
                                className="btn-primary inline-block"
                                onClick={onClose}
                            >
                                Upload Resume First
                            </a>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Resume Selection */}
                            <div>
                                <label className="label">Select Resume *</label>
                                <select
                                    name="resumeId"
                                    value={formData.resumeId}
                                    onChange={handleChange}
                                    className="input"
                                    required
                                    disabled={submitting}
                                >
                                    <option value="">Choose a resume...</option>
                                    {resumes.map((resume) => (
                                        <option key={resume.id} value={resume.id}>
                                            {resume.fileName} ({new Date(resume.uploadDate).toLocaleDateString()})
                                        </option>
                                    ))}
                                </select>
                                <p className="text-sm text-gray-500 mt-1">
                                    {resumes.length} resume{resumes.length !== 1 ? 's' : ''} available
                                </p>
                            </div>

                            {/* Cover Letter */}
                            <div>
                                <label className="label">Cover Letter *</label>
                                <textarea
                                    name="coverLetter"
                                    value={formData.coverLetter}
                                    onChange={handleChange}
                                    rows="10"
                                    className="input resize-none"
                                    placeholder="Write a compelling cover letter explaining why you're a great fit for this position..."
                                    required
                                    disabled={submitting}
                                />
                                <p className="text-sm text-gray-500 mt-1">
                                    {formData.coverLetter.length} characters
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-4 pt-4 border-t border-gray-200">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="btn-primary flex-1"
                                >
                                    {submitting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 inline" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Submitting...
                                        </>
                                    ) : (
                                        'Submit Application'
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="btn-secondary flex-1"
                                    disabled={submitting}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default ApplicationModal;
