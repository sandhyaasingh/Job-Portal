import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is already logged in
        const initializeAuth = () => {
            if (authService.isAuthenticated()) {
                const userData = authService.getCurrentUser();
                setUser(userData);
            }
            setLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async (credentials) => {
        try {
            const data = await authService.login(credentials);
            setUser({
                userId: data.userId,
                email: data.email,
                role: data.role,
            });
            toast.success('Login successful!');
            return data;
        } catch (error) {
            toast.error(error.response?.data?.error || 'Login failed');
            throw error;
        }
    };

    const register = async (userData) => {
        try {
            await authService.register(userData);
            toast.success('Registration successful! Please login.');
        } catch (error) {
            toast.error(error.response?.data?.error || 'Registration failed');
            throw error;
        }
    };

    const logout = async () => {
        try {
            await authService.logout();
            setUser(null);
            toast.success('Logged out successfully');
        } catch (error) {
            console.error('Logout error:', error);
            setUser(null);
        }
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isJobSeeker: user?.role === 'JOB_SEEKER',
        isEmployer: user?.role === 'EMPLOYER',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
