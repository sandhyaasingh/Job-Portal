package com.jobportal.notification;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class NotificationServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(NotificationServiceApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("Notification Service Started Successfully!");
        System.out.println("Service URL: http://localhost:8086");
        System.out.println("========================================\n");
    }
}
