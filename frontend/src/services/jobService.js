import api from './api';

export const jobService = {
    // Search jobs with filters
    searchJobs: async (searchParams) => {
        const response = await api.post('/jobs/search', searchParams);
        return response.data;
    },

    // Get all active jobs
    getActiveJobs: async () => {
        const response = await api.get('/jobs/active');
        return response.data;
    },

    // Get job by ID
    getJobById: async (id) => {
        const response = await api.get(`/jobs/${id}`);
        return response.data;
    },

    // Create new job (employer)
    createJob: async (jobData) => {
        const response = await api.post('/jobs', jobData);
        return response.data;
    },

    // Update job
    updateJob: async (id, jobData) => {
        const response = await api.put(`/jobs/${id}`, jobData);
        return response.data;
    },

    // Delete job
    deleteJob: async (id) => {
        const response = await api.delete(`/jobs/${id}`);
        return response.data;
    },

    // Get jobs by employer
    getEmployerJobs: async (employerId) => {
        const response = await api.get(`/jobs/employer/${employerId}`);
        return response.data;
    },

    // Save/bookmark job
    saveJob: async (jobId, userId) => {
        const response = await api.post(`/jobs/${jobId}/save?userId=${userId}`);
        return response.data;
    },

    // Unsave job
    unsaveJob: async (jobId, userId) => {
        const response = await api.delete(`/jobs/${jobId}/save?userId=${userId}`);
        return response.data;
    },

    // Get saved jobs
    getSavedJobs: async (userId) => {
        const response = await api.get(`/jobs/saved/${userId}`);
        return response.data;
    },

    // Update job status
    updateJobStatus: async (id, status) => {
        const response = await api.patch(`/jobs/${id}/status`, { status });
        return response.data;
    },
};
