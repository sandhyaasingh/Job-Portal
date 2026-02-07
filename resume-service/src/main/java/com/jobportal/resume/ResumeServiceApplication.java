package com.jobportal.resume;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class ResumeServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ResumeServiceApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("Resume Service Started Successfully!");
        System.out.println("Service URL: http://localhost:8085");
        System.out.println("========================================\n");
    }
}
