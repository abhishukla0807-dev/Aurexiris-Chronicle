package com.devlog.service;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Service handling admin authentication logic.
 * Replicates the original Node.js brute force protection and
 * email/passkey-based auth exactly.
 */
@Service
public class AuthService {

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password:}")
    private String adminPassword;

    private static final int MAX_ATTEMPTS = 5;
    private static final long LOCKOUT_TIME = 15 * 60 * 1000; // 15 minutes

    private final ConcurrentHashMap<String, FailedAttempt> failedAttempts = new ConcurrentHashMap<>();

    private static class FailedAttempt {
        int count;
        long lastAttempt;

        FailedAttempt(int count, long lastAttempt) {
            this.count = count;
            this.lastAttempt = lastAttempt;
        }
    }

    /**
     * Check if the current request is from an admin.
     */
    public boolean isAdmin(HttpServletRequest request) {
        // 1. Check for passkey in Authorization header
        String authHeader = request.getHeader("Authorization");
        String passkey = getPasskey();

        if (passkey != null && authHeader != null && authHeader.equals("Bearer " + passkey)) {
            return true;
        }

        // 2. Fallback to email header
        String userEmail = request.getHeader("x-user-email");
        if (userEmail == null) return false;

        String normalizedHeader = cleanEmail(userEmail);
        String normalizedAdmin = cleanEmail(adminEmail);

        return normalizedHeader.equals(normalizedAdmin);
    }

    /**
     * Attempt to log in with a password.
     * Returns a map with: success, token, user, error, isLocked
     */
    public Map<String, Object> login(String password, HttpServletRequest request) {
        String ip = getClientIp(request);
        String passkey = getPasskey();

        if (passkey == null || passkey.isEmpty()) {
            return Map.of("success", false, "error", "Admin password not configured in project settings");
        }

        // Check lockout
        FailedAttempt attempt = failedAttempts.get(ip);
        if (attempt != null && attempt.count >= MAX_ATTEMPTS) {
            long timeLeft = LOCKOUT_TIME - (System.currentTimeMillis() - attempt.lastAttempt);
            if (timeLeft > 0) {
                long minutesLeft = (long) Math.ceil(timeLeft / 60000.0);
                return Map.of(
                    "success", false,
                    "error", "Too many failed attempts. Try again in " + minutesLeft + " minutes.",
                    "isLocked", true
                );
            } else {
                failedAttempts.remove(ip);
            }
        }

        // Validate password
        if (password != null && password.trim().equals(passkey)) {
            failedAttempts.remove(ip);

            String email = request.getHeader("x-user-email");
            String normalizedEmail = email != null ? cleanEmail(email) : null;

            return Map.of(
                "success", true,
                "token", passkey,
                "user", Map.of(
                    "email", normalizedEmail != null ? normalizedEmail : "Passkey User",
                    "isAdmin", true
                )
            );
        } else {
            // Record failed attempt
            FailedAttempt current = failedAttempts.getOrDefault(ip,
                new FailedAttempt(0, System.currentTimeMillis()));
            current.count += 1;
            current.lastAttempt = System.currentTimeMillis();
            failedAttempts.put(ip, current);

            int remaining = MAX_ATTEMPTS - current.count;
            String error = remaining > 0
                ? "Invalid password. " + remaining + " attempts remaining."
                : "Too many failed attempts. Access blocked for 15 minutes.";

            return Map.of("success", false, "error", error);
        }
    }

    /**
     * Get user info for the current request.
     */
    public Map<String, Object> getUserInfo(HttpServletRequest request) {
        String email = request.getHeader("x-user-email");
        String normalizedHeaderEmail = email != null ? cleanEmail(email) : null;
        String normalizedAdminEmail = cleanEmail(adminEmail);

        String passkey = getPasskey();
        String authHeader = request.getHeader("Authorization");
        boolean hasValidToken = passkey != null && !passkey.isEmpty()
            && authHeader != null && authHeader.equals("Bearer " + passkey);

        boolean isAdminUser = hasValidToken
            || (normalizedHeaderEmail != null && normalizedHeaderEmail.equals(normalizedAdminEmail));

        String displayEmail = normalizedHeaderEmail != null
            ? normalizedHeaderEmail
            : (hasValidToken ? "Passkey User" : null);

        return Map.of(
            "email", displayEmail != null ? displayEmail : "",
            "isAdmin", isAdminUser,
            "debug", Map.of(
                "method", hasValidToken ? "Token" : "Header",
                "emailMatch", normalizedHeaderEmail != null && normalizedHeaderEmail.equals(normalizedAdminEmail),
                "tokenExists", passkey != null && !passkey.isEmpty()
            )
        );
    }

    private String getPasskey() {
        return (adminPassword != null && !adminPassword.isBlank()) ? adminPassword.trim() : null;
    }

    private String getClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isEmpty()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr() != null ? request.getRemoteAddr() : "unknown";
    }

    private String cleanEmail(String str) {
        if (str == null) return "";
        return str.replaceAll("^[\"']|[\"']$", "")
                  .replaceAll("[^\\x20-\\x7E]", "")
                  .trim()
                  .toLowerCase();
    }
}
