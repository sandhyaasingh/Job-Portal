package com.jobportal.profile;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * User Profile Service - Profile Management for Job Portal
 * 
 * This service handles:
 * - Job Seeker profile management
 * - Employer profile management
 * - Skills and experience tracking
 * - Profile image upload
 * - Education and work history
 * 
 * Access the service at: http://localhost:8082
 */
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class UserProfileServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(UserProfileServiceApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("User Profile Service Started Successfully!");
        System.out.println("Service URL: http://localhost:8082");
        System.out.println("========================================\n");
    }
}
