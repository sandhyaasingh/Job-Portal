import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { jobService } from '../../services/jobService';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const PostJob = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [jobData, setJobData] = useState({
        title: '',
        description: '',
        location: '',
        jobType: 'FULL_TIME',
        experienceLevel: 'MID',
        salaryRange: '',
        requirements: '',
        responsibilities: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setJobData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Add employerId to jobData
            const jobPayload = {
                ...jobData,
                employerId: user.userId
            };
            console.log('Posting job with data:', jobPayload);
            await jobService.createJob(jobPayload);
            toast.success('Job posted successfully!');
            navigate('/employer/jobs');
        } catch (error) {
            toast.error('Failed to post job');
            console.error('Error:', error);
            console.error('Error response:', error.response?.data);
            console.error('Error status:', error.response?.status);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card"
                >
                    <h1 className="text-3xl font-bold text-gray-900 mb-6">Post a New Job</h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Job Details */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Details</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="label">Job Title *</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={jobData.title}
                                        onChange={handleChange}
                                        className="input"
                                        placeholder="e.g., Senior React Developer"
                                        required
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="label">Location *</label>
                                        <input
                                            type="text"
                                            name="location"
                                            value={jobData.location}
                                            onChange={handleChange}
                                            className="input"
                                            placeholder="e.g., Remote, New York, NY"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="label">Salary Range</label>
                                        <input
                                            type="text"
                                            name="salaryRange"
                                            value={jobData.salaryRange}
                                            onChange={handleChange}
                                            className="input"
                                            placeholder="e.g., $80,000 - $120,000"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="label">Job Type *</label>
                                        <select
                                            name="jobType"
                                            value={jobData.jobType}
                                            onChange={handleChange}
                                            className="input"
                                            required
                                        >
                                            <option value="FULL_TIME">Full Time</option>
                                            <option value="PART_TIME">Part Time</option>
                                            <option value="CONTRACT">Contract</option>
                                            <option value="INTERNSHIP">Internship</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="label">Experience Level *</label>
                                        <select
                                            name="experienceLevel"
                                            value={jobData.experienceLevel}
                                            onChange={handleChange}
                                            className="input"
                                            required
                                        >
                                            <option value="ENTRY">Entry Level</option>
                                            <option value="MID">Mid Level</option>
                                            <option value="SENIOR">Senior Level</option>
                                            <option value="LEAD">Lead</option>
                                            <option value="EXECUTIVE">Executive</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="label">Job Description *</label>
                                    <textarea
                                        name="description"
                                        value={jobData.description}
                                        onChange={handleChange}
                                        rows="6"
                                        className="input"
                                        placeholder="Describe the role, company culture, and what makes this opportunity great..."
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="label">Key Responsibilities</label>
                                    <textarea
                                        name="responsibilities"
                                        value={jobData.responsibilities}
                                        onChange={handleChange}
                                        rows="4"
                                        className="input"
                                        placeholder="• Design and develop features&#10;• Collaborate with team&#10;• Code reviews"
                                    />
                                </div>

                                <div>
                                    <label className="label">Requirements *</label>
                                    <textarea
                                        name="requirements"
                                        value={jobData.requirements}
                                        onChange={handleChange}
                                        rows="4"
                                        className="input"
                                        placeholder="• 5+ years of React experience&#10;• Strong JavaScript knowledge&#10;• Bachelor's degree or equivalent"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary"
                            >
                                {loading ? 'Posting...' : 'Post Job'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/employer/dashboard')}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default PostJob;
