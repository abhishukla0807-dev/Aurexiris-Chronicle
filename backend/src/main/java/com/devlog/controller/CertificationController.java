package com.devlog.controller;

import com.devlog.model.Certification;
import com.devlog.service.AuthService;
import com.devlog.service.CertificationService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/certifications")
public class CertificationController {

    private final CertificationService certificationService;
    private final AuthService authService;

    public CertificationController(CertificationService certificationService, AuthService authService) {
        this.certificationService = certificationService;
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<List<Certification>> getAllCertifications() {
        return ResponseEntity.ok(certificationService.getAllCertifications());
    }

    @PostMapping
    public ResponseEntity<?> createCertification(
            @RequestParam("title") String title,
            @RequestParam("platform") String platform,
            @RequestParam("issuedBy") String issuedBy,
            @RequestParam("issueDate") String issueDate,
            @RequestParam(value = "expiryDate", required = false) String expiryDate,
            @RequestParam(value = "credentialId", required = false) String credentialId,
            @RequestParam("topic") String topic,
            @RequestParam("courseUrl") String courseUrl,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "featured", required = false) String featured,
            @RequestParam(value = "skills", required = false) String skills,
            @RequestParam("certificate") MultipartFile certificate,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }

        if (certificate == null || certificate.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Certificate image is required"));
        }

        try {
            Certification cert = certificationService.createCertification(
                title, platform, issuedBy, issueDate, expiryDate,
                credentialId, topic, courseUrl, description, featured,
                skills, certificate
            );
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("id", cert.getId(), "title", cert.getTitle()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateCertification(
            @PathVariable String id,
            @RequestParam("title") String title,
            @RequestParam("platform") String platform,
            @RequestParam("issuedBy") String issuedBy,
            @RequestParam("issueDate") String issueDate,
            @RequestParam(value = "expiryDate", required = false) String expiryDate,
            @RequestParam(value = "credentialId", required = false) String credentialId,
            @RequestParam("topic") String topic,
            @RequestParam("courseUrl") String courseUrl,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "featured", required = false) String featured,
            @RequestParam(value = "skills", required = false) String skills,
            @RequestParam(value = "certificate", required = false) MultipartFile certificate,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }
        try {
            Certification cert = certificationService.updateCertification(
                id, title, platform, issuedBy, issueDate, expiryDate,
                credentialId, topic, courseUrl, description, featured,
                skills, certificate
            );
            return ResponseEntity.ok(Map.of("id", cert.getId(), "title", cert.getTitle()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCertification(
            @PathVariable String id,
            HttpServletRequest httpRequest
    ) {
        if (!authService.isAdmin(httpRequest)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "Unauthorized: Only the portfolio owner can perform this action."));
        }
        try {
            certificationService.deleteCertification(id);
            return ResponseEntity.ok(Map.of("success", true));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
