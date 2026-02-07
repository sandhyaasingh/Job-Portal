import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { profileService } from '../../services/profileService';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const JobSeekerProfile = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [profile, setProfile] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        city: '',
        state: '',
        country: '',
        bio: '',
        yearsOfExperience: 0
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const data = await profileService.getJobSeekerProfile(user.userId);
            if (data) {
                setProfile({
                    firstName: data.firstName || '',
                    lastName: data.lastName || '',
                    phone: data.phone || '',
                    city: data.city || '',
                    state: data.state || '',
                    country: data.country || '',
                    bio: data.bio || '',
                    yearsOfExperience: data.yearsOfExperience || 0
                });
            }
        } catch (error) {
            console.log('No profile yet, starting fresh');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const profileData = {
                userId: user.userId,
                firstName: profile.firstName,
                lastName: profile.lastName,
                phone: profile.phone,
                city: profile.city,
                state: profile.state,
                country: profile.country,
                bio: profile.bio,
                yearsOfExperience: parseInt(profile.yearsOfExperience) || 0,
                skills: [],
                experiences: [],
                educations: []
            };

            // Try to update first, if profile doesn't exist, create it
            try {
                await profileService.updateJobSeekerProfile(user.userId, profileData);
                toast.success('Profile updated successfully!');
            } catch (updateError) {
                console.log('Update failed, creating new profile');
                await profileService.createJobSeekerProfile(profileData);
                toast.success('Profile created successfully!');
            }

            await loadProfile();
        } catch (error) {
            console.error('Error saving profile:', error);
            toast.error('Failed to save profile');
        } finally {
            setSaving(false);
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
                    <div className="border-b border-gray-200 pb-6 mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Edit Profile</h1>
                        <p className="mt-2 text-gray-600">Update your personal information and professional details</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-10">
                        {/* Personal Information */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                                <svg className="w-6 h-6 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Personal Information
                            </h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="label">First Name *</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={profile.firstName}
                                        onChange={handleChange}
                                        className="input"
                                        required
                                        placeholder="Enter your first name"
                                    />
                                </div>
                                <div>
                                    <label className="label">Last Name *</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={profile.lastName}
                                        onChange={handleChange}
                                        className="input"
                                        required
                                        placeholder="Enter your last name"
                                    />
                                </div>
                                <div>
                                    <label className="label">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        className="input"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label className="label">Years of Experience</label>
                                    <input
                                        type="number"
                                        name="yearsOfExperience"
                                        value={profile.yearsOfExperience}
                                        onChange={handleChange}
                                        className="input"
                                        min="0"
                                        max="50"
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Location Information */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                                <svg className="w-6 h-6 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Location
                            </h2>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <label className="label">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={profile.city}
                                        onChange={handleChange}
                                        className="input"
                                        placeholder="e.g., San Francisco"
                                    />
                                </div>
                                <div>
                                    <label className="label">State/Province</label>
                                    <input
                                        type="text"
                                        name="state"
                                        value={profile.state}
                                        onChange={handleChange}
                                        className="input"
                                        placeholder="e.g., California"
                                    />
                                </div>
                                <div>
                                    <label className="label">Country</label>
                                    <input
                                        type="text"
                                        name="country"
                                        value={profile.country}
                                        onChange={handleChange}
                                        className="input"
                                        placeholder="e.g., United States"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Professional Summary */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                                <svg className="w-6 h-6 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Professional Summary
                            </h2>
                            <div>
                                <label className="label">About You</label>
                                <textarea
                                    name="bio"
                                    value={profile.bio}
                                    onChange={handleChange}
                                    rows="5"
                                    className="input resize-none"
                                    placeholder="Write a brief summary about your professional background, skills, and career goals. This helps employers understand your unique value..."
                                />
                                <p className="text-sm text-gray-500 mt-2">
                                    {profile.bio.length}/1000 characters
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-6 border-t border-gray-200">
                            <button
                                type="submit"
                                disabled={saving}
                                className="btn-primary px-8 py-3 text-lg font-semibold"
                            >
                                {saving ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 inline" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Saving...
                                    </>
                                ) : (
                                    'Save Profile'
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={loadProfile}
                                className="btn-secondary px-8 py-3 text-lg font-semibold"
                                disabled={saving}
                            >
                                Reset
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default JobSeekerProfile;
