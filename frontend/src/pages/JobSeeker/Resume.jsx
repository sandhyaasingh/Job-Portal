import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { resumeService } from '../../services/resumeService';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { DocumentArrowUpIcon, TrashIcon, StarIcon } from '@heroicons/react/24/outline';

const ResumeUpload = () => {
    const { user } = useAuth();
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [deletingId, setDeletingId] = useState(null); // Track which resume is being confirmed for deletion

    useEffect(() => {
        loadResumes();
    }, []);

    const loadResumes = async () => {
        try {
            const data = await resumeService.getUserResumes(user.userId);
            setResumes(data || []);
        } catch (error) {
            console.error('Error loading resumes:', error);
            setResumes([]);
        } finally {
            setLoading(false);
        }
    };

    const handleFileSelect = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!allowedTypes.includes(file.type)) {
            toast.error('Please upload a PDF or Word document');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast.error('File size must be less than 5MB');
            return;
        }

        setUploading(true);
        try {
            await resumeService.uploadResume(file, user.userId);
            toast.success('Resume uploaded successfully!');
            loadResumes();
        } catch (error) {
            toast.error('Failed to upload resume');
            console.error('Error:', error);
        } finally {
            setUploading(false);
            e.target.value = ''; // Reset file input
        }
    };

    const handleDeleteClick = (e, resumeId) => {
        e.stopPropagation(); // Prevent event bubbling
        if (deletingId === resumeId) {
            // Second click - actually delete
            handleDelete(resumeId);
        } else {
            // First click - show confirmation
            setDeletingId(resumeId);
            toast('Click delete again to confirm', { icon: '⚠️' });
            // Auto-reset after 3 seconds
            setTimeout(() => setDeletingId(null), 3000);
        }
    };

    const handleDelete = async (resumeId) => {
        try {
            await resumeService.deleteResume(resumeId);
            toast.success('Resume deleted successfully');
            setDeletingId(null);
            loadResumes();
        } catch (error) {
            toast.error('Failed to delete resume');
            console.error('Error:', error);
            setDeletingId(null);
        }
    };

    const handleSetDefault = async (resumeId) => {
        try {
            await resumeService.setDefaultResume(resumeId);
            toast.success('Default resume updated');
            loadResumes();
        } catch (error) {
            toast.error('Failed to set default resume');
            console.error('Error:', error);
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
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
                        <label className="btn-primary cursor-pointer">
                            {uploading ? 'Uploading...' : '+ Upload Resume'}
                            <input
                                type="file"
                                className="hidden"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileSelect}
                                disabled={uploading}
                            />
                        </label>
                    </div>

                    <p className="text-gray-600 mb-6">
                        Upload your resume to apply for jobs. Supported formats: PDF, DOC, DOCX (Max 5MB)
                    </p>

                    {/* Resume List */}
                    {resumes.length > 0 ? (
                        <div className="space-y-4">
                            {resumes.map((resume) => (
                                <motion.div
                                    key={resume.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                                                <DocumentArrowUpIcon className="h-6 w-6 text-primary-600" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                                    {resume.fileName}
                                                    {resume.isDefault && (
                                                        <span className="badge badge-green text-xs">Default</span>
                                                    )}
                                                </h3>
                                                <p className="text-sm text-gray-600">
                                                    Uploaded {new Date(resume.uploadedAt).toLocaleDateString()}
                                                    {' • '}
                                                    {(resume.fileSize / 1024).toFixed(2)} KB
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {!resume.isDefault && (
                                                <button
                                                    onClick={() => handleSetDefault(resume.id)}
                                                    className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors"
                                                    title="Set as default"
                                                >
                                                    <StarIcon className="h-5 w-5" />
                                                </button>
                                            )}
                                            <a
                                                href={resume.fileUrl}
                                                download
                                                className="btn-secondary text-sm"
                                            >
                                                Download
                                            </a>
                                            <button
                                                onClick={(e) => handleDeleteClick(e, resume.id)}
                                                className={`p-2 rounded-lg transition-all ${deletingId === resume.id
                                                        ? 'bg-red-600 text-white animate-pulse'
                                                        : 'text-red-600 hover:bg-red-50'
                                                    }`}
                                                title={deletingId === resume.id ? 'Click again to confirm' : 'Delete resume'}
                                            >
                                                <TrashIcon className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                            <DocumentArrowUpIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">No resumes uploaded yet</h3>
                            <p className="text-gray-600 mb-4">Upload your first resume to start applying for jobs</p>
                            <label className="btn-primary cursor-pointer inline-block">
                                Upload Resume
                                <input
                                    type="file"
                                    className="hidden"
                                    accept=".pdf,.doc,.docx"
                                    onChange={handleFileSelect}
                                    disabled={uploading}
                                />
                            </label>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default ResumeUpload;
