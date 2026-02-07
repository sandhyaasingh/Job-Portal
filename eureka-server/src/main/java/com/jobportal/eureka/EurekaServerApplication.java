package com.jobportal.eureka;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

/**
 * Eureka Server - Service Discovery for Job Portal Microservices
 * 
 * This server acts as a registry for all microservices in the Job Portal
 * application.
 * Each microservice will register itself with this Eureka Server upon startup.
 * 
 * Access the Eureka Dashboard at: http://localhost:8761
 */
@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {

    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("Eureka Server Started Successfully!");
        System.out.println("Dashboard URL: http://localhost:8761");
        System.out.println("========================================\n");
    }
}
