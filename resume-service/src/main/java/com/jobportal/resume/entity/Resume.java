package com.jobportal.resume.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "resumes")
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private String fileName;

    @Column(nullable = false)
    private String filePath;

    @Column(nullable = false)
    private String fileType; // PDF, DOCX

    private Long fileSize;

    private Boolean isDefault = false;

    @Column(name = "uploaded_date")
    private LocalDateTime uploadedDate;

    @Column(length = 5000)
    private String parsedText; // Extracted text content

    @Column(length = 2000)
    private String extractedSkills;

    @Column(length = 2000)
    private String extractedExperience;

    @Column(length = 1000)
    private String extractedEducation;

    @Column(length = 500)
    private String extractedContact;

    @PrePersist
    protected void onCreate() {
        uploadedDate = LocalDateTime.now();
    }

    public Resume() {}

    public Resume(Long id, Long userId, String fileName, String filePath, String fileType, Long fileSize, Boolean isDefault, LocalDateTime uploadedDate, String parsedText, String extractedSkills, String extractedExperience, String extractedEducation, String extractedContact) {
        this.id = id;
        this.userId = userId;
        this.fileName = fileName;
        this.filePath = filePath;
        this.fileType = fileType;
        this.fileSize = fileSize;
        this.isDefault = isDefault;
        this.uploadedDate = uploadedDate;
        this.parsedText = parsedText;
        this.extractedSkills = extractedSkills;
        this.extractedExperience = extractedExperience;
        this.extractedEducation = extractedEducation;
        this.extractedContact = extractedContact;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }

    public String getFileType() { return fileType; }
    public void setFileType(String fileType) { this.fileType = fileType; }

    public Long getFileSize() { return fileSize; }
    public void setFileSize(Long fileSize) { this.fileSize = fileSize; }

    public Boolean getIsDefault() { return isDefault; }
    public void setIsDefault(Boolean isDefault) { this.isDefault = isDefault; }

    public LocalDateTime getUploadedDate() { return uploadedDate; }
    public void setUploadedDate(LocalDateTime uploadedDate) { this.uploadedDate = uploadedDate; }

    public String getParsedText() { return parsedText; }
    public void setParsedText(String parsedText) { this.parsedText = parsedText; }

    public String getExtractedSkills() { return extractedSkills; }
    public void setExtractedSkills(String extractedSkills) { this.extractedSkills = extractedSkills; }

    public String getExtractedExperience() { return extractedExperience; }
    public void setExtractedExperience(String extractedExperience) { this.extractedExperience = extractedExperience; }

    public String getExtractedEducation() { return extractedEducation; }
    public void setExtractedEducation(String extractedEducation) { this.extractedEducation = extractedEducation; }

    public String getExtractedContact() { return extractedContact; }
    public void setExtractedContact(String extractedContact) { this.extractedContact = extractedContact; }

    @Override
    public String toString() {
        return "Resume{" +
                "id=" + id +
                ", userId=" + userId +
                ", fileName='" + fileName + '\'' +
                '}';
    }
}
