package com.jobportal.notification.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class EmailService {

        private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    @Autowired
    private JavaMailSender mailSender;

    @Value("${app.email.from}")
    private String fromEmail;

    @Value("${app.email.enabled:true}")
    private boolean emailEnabled;

    public void sendEmail(String to, String subject, String body) {
        if (!emailEnabled) {
            log.info("Email sending is disabled. Would have sent email to: {}", to);
            return;
        }

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);

            mailSender.send(message);
            log.info("Email sent successfully to: {}", to);
        } catch (Exception e) {
            log.error("Failed to send email to: " + to, e);
            throw new RuntimeException("Failed to send email", e);
        }
    }

    public String getApplicationStatusEmailBody(String applicantName, String jobTitle, String companyName,
            String status) {
        return switch (status) {
            case "SHORTLISTED" -> String.format(
                    """
                            Dear %s,

                            Congratulations! We are pleased to inform you that your application for the position of %s at %s has been shortlisted.

                            Our hiring team was impressed with your qualifications and experience. You can expect to hear from us soon regarding the next steps in the recruitment process.

                            We appreciate your interest in joining our team and look forward to speaking with you.

                            Best regards,
                            %s Hiring Team

                            ---
                            This is an automated message from JobPortal. Please do not reply to this email.
                            """,
                    applicantName, jobTitle, companyName, companyName);

            case "UNDER_REVIEW" -> String.format(
                    """
                            Dear %s,

                            Thank you for applying for the position of %s at %s.

                            We wanted to let you know that your application is currently under review by our hiring team. We will keep you updated on your application status.

                            Thank you for your patience and interest in our company.

                            Best regards,
                            %s Hiring Team

                            ---
                            This is an automated message from JobPortal. Please do not reply to this email.
                            """,
                    applicantName, jobTitle, companyName, companyName);

            case "REJECTED" -> String.format(
                    """
                            Dear %s,

                            Thank you for your interest in the position of %s at %s and for taking the time to apply.

                            After careful consideration, we regret to inform you that we have decided to move forward with other candidates whose qualifications more closely match our current needs.

                            We appreciate your interest in our company and encourage you to apply for future openings that match your skills and experience.

                            We wish you all the best in your job search.

                            Best regards,
                            %s Hiring Team

                            ---
                            This is an automated message from JobPortal. Please do not reply to this email.
                            """,
                    applicantName, jobTitle, companyName, companyName);

            case "ACCEPTED" -> String.format(
                    """
                            Dear %s,

                            Congratulations! We are delighted to offer you the position of %s at %s.

                            We were very impressed with your qualifications, experience, and enthusiasm. We believe you will be a valuable addition to our team.

                            Our HR team will be reaching out to you shortly with the offer letter and next steps.

                            We look forward to welcoming you to our team!

                            Best regards,
                            %s Hiring Team

                            ---
                            This is an automated message from JobPortal. Please do not reply to this email.
                            """,
                    applicantName, jobTitle, companyName, companyName);

            default -> String.format("""
                    Dear %s,

                    Your application status for the position of %s at %s has been updated to: %s.

                    Please log in to your JobPortal account to view more details.

                    Best regards,
                    JobPortal Team

                    ---
                    This is an automated message from JobPortal. Please do not reply to this email.
                    """, applicantName, jobTitle, companyName, status);
        };
    }

    public String getApplicationStatusEmailSubject(String jobTitle, String status) {
        return switch (status) {
            case "SHORTLISTED" -> "Good News! Your Application Has Been Shortlisted - " + jobTitle;
            case "UNDER_REVIEW" -> "Application Update: Under Review - " + jobTitle;
            case "REJECTED" -> "Application Status Update - " + jobTitle;
            case "ACCEPTED" -> "Congratulations! Job Offer - " + jobTitle;
            default -> "Application Status Update - " + jobTitle;
        };
    }
}
