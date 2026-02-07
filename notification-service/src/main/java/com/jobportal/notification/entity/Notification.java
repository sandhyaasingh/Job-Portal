package com.jobportal.notification.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;
    private String email;
    private String subject;
    @Column(length = 2000)
    private String message;
    @Enumerated(EnumType.STRING)
    private NotificationType type; // EMAIL, SMS, IN_APP
    @Enumerated(EnumType.STRING)
    private NotificationStatus status; // PENDING, SENT, FAILED
    private LocalDateTime sentDate;

    @PrePersist
    protected void onCreate() {
        sentDate = LocalDateTime.now();
    }

    public enum NotificationType {
        EMAIL, SMS, IN_APP
    }

    public enum NotificationStatus {
        PENDING, SENT, FAILED
    }

    // Constructors
    public Notification() {}

    public Notification(Long id, Long userId, String email, String subject, String message, NotificationType type, NotificationStatus status, LocalDateTime sentDate) {
        this.id = id;
        this.userId = userId;
        this.email = email;
        this.subject = subject;
        this.message = message;
        this.type = type;
        this.status = status;
        this.sentDate = sentDate;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public NotificationType getType() { return type; }
    public void setType(NotificationType type) { this.type = type; }

    public NotificationStatus getStatus() { return status; }
    public void setStatus(NotificationStatus status) { this.status = status; }

    public LocalDateTime getSentDate() { return sentDate; }
    public void setSentDate(LocalDateTime sentDate) { this.sentDate = sentDate; }

    @Override
    public String toString() {
        return "Notification{" +
                "id=" + id +
                ", userId=" + userId +
                ", subject='" + subject + '\'' +
                '}';
    }
}
