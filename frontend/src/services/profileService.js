import api from './api';

export const profileService = {
    // Job Seeker Profile
    getJobSeekerProfile: async (userId) => {
        const response = await api.get(`/profiles/jobseeker/user/${userId}`);
        return response.data;
    },

    createJobSeekerProfile: async (profileData) => {
        const response = await api.post('/profiles/jobseeker', profileData);
        return response.data;
    },

    updateJobSeekerProfile: async (userId, profileData) => {
        const response = await api.put(`/profiles/jobseeker/user/${userId}`, profileData);
        return response.data;
    },

    // Employer Profile
    getEmployerProfile: async (userId) => {
        const response = await api.get(`/profiles/employer/user/${userId}`);
        return response.data;
    },

    createEmployerProfile: async (profileData) => {
        const response = await api.post('/profiles/employer', profileData);
        return response.data;
    },

    updateEmployerProfile: async (userId, profileData) => {
        const response = await api.put(`/profiles/employer/user/${userId}`, profileData);
        return response.data;
    },
};
