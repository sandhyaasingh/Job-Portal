package com.jobportal.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

/**
 * API Gateway - Central Entry Point for Job Portal Microservices
 * 
 * This gateway provides:
 * - Single entry point for all client requests
 * - Dynamic routing to microservices via Eureka
 * - Load balancing across service instances
 * - CORS configuration for React frontend
 * - Security filtering and authentication
 * 
 * Access the gateway at: http://localhost:8080
 */
@SpringBootApplication
@EnableDiscoveryClient
public class ApiGatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("API Gateway Started Successfully!");
        System.out.println("Gateway URL: http://localhost:8080");
        System.out.println("========================================\n");
    }
}
