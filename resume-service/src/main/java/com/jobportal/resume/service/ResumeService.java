package com.jobportal.resume.service;

import com.jobportal.resume.entity.Resume;
import com.jobportal.resume.repository.ResumeRepository;
import com.jobportal.resume.config.FileStorageConfig;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class ResumeService {

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private FileStorageConfig fileStorageConfig;

    @Transactional
    public Resume uploadResume(MultipartFile file, Long userId) throws IOException {
        // Validate file
        if (file.isEmpty()) {
            throw new RuntimeException("File is empty");
        }

        String originalFilename = file.getOriginalFilename();
        String fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));

        if (!fileExtension.equalsIgnoreCase(".pdf") && !fileExtension.equalsIgnoreCase(".docx")) {
            throw new RuntimeException("Only PDF and DOCX files are allowed");
        }

        // Generate unique filename
        String uniqueFilename = UUID.randomUUID().toString() + fileExtension;
        Path uploadPath = Paths.get(fileStorageConfig.getUploadDir());
        Path filePath = uploadPath.resolve(uniqueFilename);

        // Save file
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        // Create resume entity
        Resume resume = new Resume();
        resume.setUserId(userId);
        resume.setFileName(originalFilename);
        resume.setFilePath(filePath.toString());
        resume.setFileType(fileExtension.substring(1).toUpperCase());
        resume.setFileSize(file.getSize());

        // Set as default if first resume
        long userResumeCount = resumeRepository.countByUserId(userId);
        if (userResumeCount == 0) {
            resume.setIsDefault(true);
        }

        return resumeRepository.save(resume);
    }

    public Resume getResumeById(Long id) {
        return resumeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resume not found with ID: " + id));
    }

    public List<Resume> getResumesByUser(Long userId) {
        return resumeRepository.findByUserId(userId);
    }

    public Resume getDefaultResume(Long userId) {
        return resumeRepository.findByUserIdAndIsDefaultTrue(userId)
                .orElse(null);
    }

    @Transactional
    public Resume setDefaultResume(Long id, Long userId) {
        // Unset all other defaults for this user
        List<Resume> userResumes = resumeRepository.findByUserId(userId);
        userResumes.forEach(r -> r.setIsDefault(false));
        resumeRepository.saveAll(userResumes);

        // Set this resume as default
        Resume resume = getResumeById(id);
        if (!resume.getUserId().equals(userId)) {
            throw new RuntimeException("Resume does not belong to this user");
        }
        resume.setIsDefault(true);
        return resumeRepository.save(resume);
    }

    @Transactional
    public void deleteResume(Long id) throws IOException {
        Resume resume = getResumeById(id);

        // Delete file
        Path filePath = Paths.get(resume.getFilePath());
        Files.deleteIfExists(filePath);

        // Delete database record
        resumeRepository.delete(resume);
    }

    public byte[] downloadResume(Long id) throws IOException {
        Resume resume = getResumeById(id);
        Path filePath = Paths.get(resume.getFilePath());
        return Files.readAllBytes(filePath);
    }
}
