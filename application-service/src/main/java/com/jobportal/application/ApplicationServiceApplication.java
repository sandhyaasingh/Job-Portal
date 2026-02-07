package com.jobportal.application;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * Application Service - Job Application Management for Job Portal
 * 
 * This service handles:
 * - Job application submission
 * - Application status tracking
 * - Candidate pipeline management
 * - Application history
 * - Employer application review
 * 
 * Access the service at: http://localhost:8084
 */
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class ApplicationServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApplicationServiceApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("Application Service Started Successfully!");
        System.out.println("Service URL: http://localhost:8084");
        System.out.println("========================================\n");
    }
}
