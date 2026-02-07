import api from './api';

export const notificationService = {
    getUserNotifications: async (userId) => {
        const response = await api.get(`/notifications/user/${userId}`);
        return response.data;
    },

    markAsRead: async (notificationId) => {
        const response = await api.put(`/notifications/${notificationId}/read`);
        return response.data;
    },

    getNotificationsByEmail: async (email) => {
        const response = await api.get(`/notifications/email/${encodeURIComponent(email)}`);
        return response.data;
    }
};
