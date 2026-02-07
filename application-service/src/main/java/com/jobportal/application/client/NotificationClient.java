package com.jobportal.application.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class NotificationClient {

    private static final Logger log = LoggerFactory.getLogger(NotificationClient.class);

    @Value("${notification.service.url:http://localhost:8087}")
    private String notificationServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public void sendApplicationStatusNotification(Long userId, String email, String applicantName,
            String jobTitle, String companyName, String status) {
        try {
            NotificationRequest request = new NotificationRequest();
            request.setUserId(userId);
            request.setEmail(email);
            request.setApplicantName(applicantName);
            request.setJobTitle(jobTitle);
            request.setCompanyName(companyName);
            request.setStatus(status);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<NotificationRequest> entity = new HttpEntity<>(request, headers);

            String url = notificationServiceUrl + "/api/notifications/application-status";
            restTemplate.postForObject(url, entity, Object.class);

            log.info("Notification sent successfully to {} for status {}", email, status);
        } catch (Exception e) {
            log.error("Failed to send notification to " + email, e);
            // Don't throw - notifications should not break the main flow
        }
    }

    public String getUserEmail(Long userId) {
        try {
            String url = "http://localhost:8081/api/auth/user/" + userId;
            UserResponse user = restTemplate.getForObject(url, UserResponse.class);
            return user != null ? user.getEmail() : null;
        } catch (Exception e) {
            log.error("Failed to fetch user email for userId: " + userId, e);
            return null;
        }
    }

    public static class NotificationRequest {
        private Long userId;
        private String email;
        private String applicantName;
        private String jobTitle;
        private String companyName;
        private String status;

        public NotificationRequest() {}

        public NotificationRequest(Long userId, String email, String applicantName, String jobTitle, String companyName, String status) {
            this.userId = userId;
            this.email = email;
            this.applicantName = applicantName;
            this.jobTitle = jobTitle;
            this.companyName = companyName;
            this.status = status;
        }

        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getApplicantName() { return applicantName; }
        public void setApplicantName(String applicantName) { this.applicantName = applicantName; }

        public String getJobTitle() { return jobTitle; }
        public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

        public String getCompanyName() { return companyName; }
        public void setCompanyName(String companyName) { this.companyName = companyName; }

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }

    public static class UserResponse {
        private Long id;
        private String username;
        private String email;
        private String role;

        public UserResponse() {}

        public UserResponse(Long id, String username, String email, String role) {
            this.id = id;
            this.username = username;
            this.email = email;
            this.role = role;
        }

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }
}
