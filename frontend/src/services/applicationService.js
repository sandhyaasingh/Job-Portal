import api from './api';

export const applicationService = {
    // Submit job application
    submitApplication: async (applicationData) => {
        const response = await api.post('/applications', applicationData);
        return response.data;
    },

    // Get application by ID
    getApplicationById: async (id) => {
        const response = await api.get(`/applications/${id}`);
        return response.data;
    },

    // Get all applications by job seeker
    getJobSeekerApplications: async (jobSeekerId) => {
        const response = await api.get(`/applications/jobseeker/${jobSeekerId}`);
        return response.data;
    },

    // Get all applications for a job (employer)
    getJobApplications: async (jobId) => {
        const response = await api.get(`/applications/job/${jobId}`);
        return response.data;
    },

    // Update application status (employer)
    updateApplicationStatus: async (id, status, notes) => {
        const response = await api.patch(`/applications/${id}/status`, { status, notes });
        return response.data;
    },

    // Withdraw application (job seeker)
    withdrawApplication: async (id) => {
        const response = await api.patch(`/applications/${id}/withdraw`);
        return response.data;
    },
};
