import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationService } from '../../services/notificationService';
import { motion } from 'framer-motion';
import {
    BellIcon,
    CheckCircleIcon,
    XCircleIcon,
    ClockIcon,
    EnvelopeIcon,
    SparklesIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Notifications = () => {
    const { user } = useAuth();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('ALL');

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        try {
            const data = await notificationService.getNotificationsByEmail(user.email);
            setNotifications(data.sort((a, b) => new Date(b.sentDate) - new Date(a.sentDate)));
        } catch (error) {
            console.error('Error loading notifications:', error);
            toast.error('Failed to load notifications');
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (subject) => {
        if (subject.includes('Shortlisted')) return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
        if (subject.includes('Rejected')) return <XCircleIcon className="h-6 w-6 text-red-500" />;
        if (subject.includes('Offer')) return <SparklesIcon className="h-6 w-6 text-yellow-500" />;
        if (subject.includes('Under Review')) return <ClockIcon className="h-6 w-6 text-blue-500" />;
        return <EnvelopeIcon className="h-6 w-6 text-gray-500" />;
    };

    const getStatusColor = (subject) => {
        if (subject.includes('Shortlisted')) return 'bg-green-50 border-green-200';
        if (subject.includes('Rejected')) return 'bg-red-50 border-red-200';
        if (subject.includes('Offer')) return 'bg-yellow-50 border-yellow-200';
        if (subject.includes('Under Review')) return 'bg-blue-50 border-blue-200';
        return 'bg-gray-50 border-gray-200';
    };

    const filteredNotifications = filter === 'ALL'
        ? notifications
        : notifications.filter(n => n.status === filter);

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
                >
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-2">
                            <BellIcon className="h-8 w-8 text-primary-600" />
                            <h1 className="text-4xl font-bold text-gray-900">Notifications</h1>
                        </div>
                        <p className="text-gray-600">
                            Stay updated on your job applications
                        </p>
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                        {['ALL', 'SENT', 'PENDING', 'FAILED'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${filter === status
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {status}
                                {status === 'ALL' && ` (${notifications.length})`}
                                {status !== 'ALL' && ` (${notifications.filter(n => n.status === status).length})`}
                            </button>
                        ))}
                    </div>

                    {/* Notifications List */}
                    {filteredNotifications.length === 0 ? (
                        <div className="card text-center py-12">
                            <BellIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                                No Notifications Yet
                            </h2>
                            <p className="text-gray-600">
                                You'll receive notifications here when there are updates on your applications
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredNotifications.map((notification, index) => (
                                <motion.div
                                    key={notification.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className={`card border-2 ${getStatusColor(notification.subject)} hover:shadow-lg transition-all`}
                                >
                                    <div className="flex gap-4">
                                        {/* Icon */}
                                        <div className="flex-shrink-0 mt-1">
                                            {getStatusIcon(notification.subject)}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {notification.subject}
                                                </h3>
                                                <span className={`badge ${notification.status === 'SENT' ? 'badge-green' :
                                                    notification.status === 'PENDING' ? 'badge-yellow' :
                                                        'badge-red'
                                                    }`}>
                                                    {notification.status}
                                                </span>
                                            </div>

                                            <div className="text-sm text-gray-600 mb-3">
                                                <EnvelopeIcon className="h-4 w-4 inline mr-1" />
                                                {notification.email}
                                            </div>

                                            <div className="bg-white/80 rounded-lg p-4 mb-3">
                                                <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                                                    {notification.message}
                                                </p>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-gray-500">
                                                    {new Date(notification.sentDate).toLocaleString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </span>
                                                <span className={`text-xs px-2 py-1 rounded ${notification.type === 'EMAIL' ? 'bg-blue-100 text-blue-800' :
                                                    notification.type === 'SMS' ? 'bg-purple-100 text-purple-800' :
                                                        'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {notification.type}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Notifications;
