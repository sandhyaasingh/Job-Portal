package com.jobportal.job;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * Job Service - Job Posting and Search for Job Portal
 * 
 * This service handles:
 * - Job posting creation and management
 * - Job search with filters
 * - Job categorization
 * - Job bookmarking for job seekers
 * - Active/inactive job status management
 * 
 * Access the service at: http://localhost:8083
 */
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class JobServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(JobServiceApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("Job Service Started Successfully!");
        System.out.println("Service URL: http://localhost:8083");
        System.out.println("========================================\n");
    }
}
