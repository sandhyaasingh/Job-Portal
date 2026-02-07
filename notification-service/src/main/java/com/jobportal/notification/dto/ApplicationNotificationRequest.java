package com.jobportal.notification.dto;

public class ApplicationNotificationRequest {
    private Long userId;
    private String email;
    private String applicantName;
    private String jobTitle;
    private String companyName;
    private String status;

    public ApplicationNotificationRequest() {}

    public ApplicationNotificationRequest(Long userId, String email, String applicantName, String jobTitle, String companyName, String status) {
        this.userId = userId;
        this.email = email;
        this.applicantName = applicantName;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.status = status;
    }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getApplicantName() { return applicantName; }
    public void setApplicantName(String applicantName) { this.applicantName = applicantName; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
