package com.jobportal.auth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

/**
 * Auth Service - Authentication and Authorization for Job Portal
 * 
 * This service handles:
 * - User registration (Job Seekers and Employers)
 * - User login with JWT token generation
 * - OAuth2 authentication (Google, GitHub)
 * - Token validation and refresh
 * - Role-based access control
 * 
 * Access the service at: http://localhost:8081
 */
@SpringBootApplication
@EnableDiscoveryClient
public class AuthServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("Auth Service Started Successfully!");
        System.out.println("Service URL: http://localhost:8081");
        System.out.println("========================================\n");
    }
}
