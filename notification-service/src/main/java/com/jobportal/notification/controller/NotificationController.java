package com.jobportal.notification.controller;

import com.jobportal.notification.dto.ApplicationNotificationRequest;
import com.jobportal.notification.entity.Notification;
import com.jobportal.notification.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    @Autowired
    private NotificationService service;

    @PostMapping("/send")
    public ResponseEntity<Notification> send(@RequestBody Map<String, Object> request) {
        Long userId = Long.valueOf(request.get("userId").toString());
        String email = (String) request.get("email");
        String subject = (String) request.get("subject");
        String message = (String) request.get("message");
        return ResponseEntity.ok(service.sendNotification(userId, email, subject, message));
    }

    @PostMapping("/application-status")
    public ResponseEntity<Notification> sendApplicationStatusNotification(
            @RequestBody ApplicationNotificationRequest request) {
        return ResponseEntity.ok(service.sendApplicationStatusNotification(
                request.getUserId(),
                request.getEmail(),
                request.getApplicantName(),
                request.getJobTitle(),
                request.getCompanyName(),
                request.getStatus()));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Notification>> getUserNotifications(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getUserNotifications(userId));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<List<Notification>> getNotificationsByEmail(@PathVariable String email) {
        return ResponseEntity.ok(service.getNotificationsByEmail(email));
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "Notification Service"));
    }
}
