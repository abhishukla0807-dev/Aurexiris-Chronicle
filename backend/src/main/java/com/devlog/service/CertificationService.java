package com.devlog.service;

import com.devlog.model.Certification;
import com.devlog.repository.CertificationRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class CertificationService {

    private final CertificationRepository certificationRepository;

    @Value("${app.upload.dir}")
    private String uploadDir;

    public CertificationService(CertificationRepository certificationRepository) {
        this.certificationRepository = certificationRepository;
    }

    public List<Certification> getAllCertifications() {
        return certificationRepository.findAllByOrderByIssueDateDesc();
    }

    public Certification createCertification(
            String title, String platform, String issuedBy, String issueDate,
            String expiryDate, String credentialId, String topic, String courseUrl,
            String description, String featured, String skills, MultipartFile certificate
    ) throws IOException {
        // Save uploaded file
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String originalFilename = certificate.getOriginalFilename();
        String extension = originalFilename != null && originalFilename.contains(".")
            ? originalFilename.substring(originalFilename.lastIndexOf("."))
            : "";
        String uniqueFilename = "certificate-" + System.currentTimeMillis() + "-"
            + Math.round(Math.random() * 1e9) + extension;

        Path filePath = uploadPath.resolve(uniqueFilename);
        certificate.transferTo(filePath.toFile());

        String certificateImage = "/certificates/" + uniqueFilename;

        // Parse skills
        List<String> skillList;
        if (skills != null && !skills.isBlank()) {
            skillList = Arrays.stream(skills.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toList());
        } else {
            skillList = List.of();
        }

        Certification cert = new Certification();
        cert.setId(generateId());
        cert.setTitle(title);
        cert.setPlatform(platform);
        cert.setIssuedBy(issuedBy);
        cert.setIssueDate(issueDate);
        cert.setExpiryDate(expiryDate != null && !expiryDate.isBlank() ? expiryDate : null);
        cert.setCredentialId(credentialId != null && !credentialId.isBlank() ? credentialId : null);
        cert.setTopic(topic);
        cert.setCertificateImage(certificateImage);
        cert.setCourseUrl(courseUrl);
        cert.setDescription(description != null && !description.isBlank() ? description : null);
        cert.setFeatured("true".equals(featured));
        cert.setSkills(skillList);

        return certificationRepository.save(cert);
    }

    public void deleteCertification(String id) throws IOException {
        Certification cert = certificationRepository.findById(id).orElseThrow(() -> new RuntimeException("Certification not found"));
        deleteFile(cert.getCertificateImage());
        certificationRepository.deleteById(id);
    }

    public Certification updateCertification(
            String id, String title, String platform, String issuedBy, String issueDate,
            String expiryDate, String credentialId, String topic, String courseUrl,
            String description, String featured, String skills, MultipartFile certificate
    ) throws IOException {
        Certification cert = certificationRepository.findById(id).orElseThrow(() -> new RuntimeException("Certification not found"));

        if (certificate != null && !certificate.isEmpty()) {
            deleteFile(cert.getCertificateImage());

            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
            String originalFilename = certificate.getOriginalFilename();
            String extension = originalFilename != null && originalFilename.contains(".")
                ? originalFilename.substring(originalFilename.lastIndexOf(".")) : "";
            String uniqueFilename = "certificate-" + System.currentTimeMillis() + "-" + Math.round(Math.random() * 1e9) + extension;
            Path filePath = uploadPath.resolve(uniqueFilename);
            certificate.transferTo(filePath.toFile());
            cert.setCertificateImage("/certificates/" + uniqueFilename);
        }

        List<String> skillList;
        if (skills != null && !skills.isBlank()) {
            skillList = Arrays.stream(skills.split(","))
                .map(String::trim).filter(s -> !s.isEmpty()).collect(Collectors.toList());
        } else {
            skillList = List.of();
        }

        cert.setTitle(title);
        cert.setPlatform(platform);
        cert.setIssuedBy(issuedBy);
        cert.setIssueDate(issueDate);
        cert.setExpiryDate(expiryDate != null && !expiryDate.isBlank() ? expiryDate : null);
        cert.setCredentialId(credentialId != null && !credentialId.isBlank() ? credentialId : null);
        cert.setTopic(topic);
        cert.setCourseUrl(courseUrl);
        cert.setDescription(description != null && !description.isBlank() ? description : null);
        cert.setFeatured("true".equals(featured));
        cert.setSkills(skillList);

        return certificationRepository.save(cert);
    }

    private void deleteFile(String certificateImage) {
        if (certificateImage != null && certificateImage.startsWith("/certificates/")) {
            String filename = certificateImage.substring("/certificates/".length());
            Path filePath = Paths.get(uploadDir).resolve(filename);
            try {
                Files.deleteIfExists(filePath);
            } catch (IOException e) {
                // Ignore file deletion errors
            }
        }
    }

    private String generateId() {
        return UUID.randomUUID().toString().substring(0, 9);
    }
}
