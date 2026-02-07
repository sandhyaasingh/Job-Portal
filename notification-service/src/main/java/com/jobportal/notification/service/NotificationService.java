package com.jobportal.notification.service;

import com.jobportal.notification.entity.Notification;
import com.jobportal.notification.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.List;

@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);
    @Autowired
    private NotificationRepository repository;

    @Autowired
    private EmailService emailService;

    public Notification sendNotification(Long userId, String email, String subject, String message) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setEmail(email);
        notification.setSubject(subject);
        notification.setMessage(message);
        notification.setType(Notification.NotificationType.EMAIL);

        try {
            emailService.sendEmail(email, subject, message);
            notification.setStatus(Notification.NotificationStatus.SENT);
            log.info("Notification sent successfully to userId: {}, email: {}", userId, email);
        } catch (Exception e) {
            notification.setStatus(Notification.NotificationStatus.FAILED);
            log.error("Failed to send notification to userId: " + userId, e);
        }

        return repository.save(notification);
    }

    public Notification sendApplicationStatusNotification(Long userId, String email, String applicantName,
            String jobTitle, String companyName, String status) {
        log.info("Sending application status notification - userId: {}, status: {}, job: {}", userId, status, jobTitle);
        String subject = emailService.getApplicationStatusEmailSubject(jobTitle, status);
        String message = emailService.getApplicationStatusEmailBody(applicantName, jobTitle, companyName, status);
        return sendNotification(userId, email, subject, message);
    }

    public List<Notification> getUserNotifications(Long userId) {
        return repository.findByUserId(userId);
    }

    public List<Notification> getNotificationsByEmail(String email) {
        return repository.findByEmail(email);
    }
}
