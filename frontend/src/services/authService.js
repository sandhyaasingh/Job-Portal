import api from './api';

export const authService = {
    // Register new user
    register: async (userData) => {
        console.log('Registration data received:', userData);

        // Validate name is provided (signup form uses 'name', not 'fullName')
        const rawName = userData.name || userData.fullName;
        if (!rawName || rawName.trim().length === 0) {
            throw new Error('Please enter your full name');
        }

        // Split fullName into firstName and lastName for backend
        const nameParts = rawName.trim().split(' ').filter(part => part.length > 0);

        let firstName, lastName;
        if (nameParts.length === 0) {
            throw new Error('Please enter a valid name');
        } else if (nameParts.length === 1) {
            // Only one name provided, use it for both
            firstName = nameParts[0];
            lastName = nameParts[0];
        } else {
            // Multiple names: first word is firstName, rest is lastName
            firstName = nameParts[0];
            lastName = nameParts.slice(1).join(' ');
        }

        console.log('Sending to backend:', { email: userData.email, firstName, lastName, role: userData.role });

        const response = await api.post('/auth/register', {
            email: userData.email,
            password: userData.password,
            firstName,
            lastName,
            role: userData.role,
        });
        return response.data;
    },

    // Login user
    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        const { accessToken, refreshToken, userId, email, role } = response.data;

        // Store tokens and user info
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('userId', userId);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userRole', role);

        return response.data;
    },

    // Logout user
    logout: async () => {
        try {
            await api.post('/auth/logout');
        } finally {
            localStorage.clear();
        }
    },

    // Get current user from localStorage
    getCurrentUser: () => {
        return {
            userId: localStorage.getItem('userId'),
            email: localStorage.getItem('userEmail'),
            role: localStorage.getItem('userRole'),
        };
    },

    // Check if user is authenticated
    isAuthenticated: () => {
        return !!localStorage.getItem('accessToken');
    },
};
