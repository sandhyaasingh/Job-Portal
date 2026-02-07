import api from './api';

export const resumeService = {
    // Upload resume
    uploadResume: async (file, userId) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('userId', userId);

        const response = await api.post('/resumes/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Get user resumes
    getUserResumes: async (userId) => {
        const response = await api.get(`/resumes/user/${userId}`);
        return response.data;
    },

    // Get default resume
    getDefaultResume: async (userId) => {
        const response = await api.get(`/resumes/user/${userId}/default`);
        return response.data;
    },

    // Set default resume
    setDefaultResume: async (id, userId) => {
        const response = await api.patch(`/resumes/${id}/set-default?userId=${userId}`);
        return response.data;
    },

    // Download resume
    downloadResume: async (id) => {
        const response = await api.get(`/resumes/${id}/download`, {
            responseType: 'blob',
        });
        return response.data;
    },

    // Delete resume
    deleteResume: async (id) => {
        const response = await api.delete(`/resumes/${id}`);
        return response.data;
    },
};
