package com.devlog.controller;

import com.devlog.dto.LoginRequest;
import com.devlog.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/auth/login")
    public ResponseEntity<Map<String, Object>> login(
            @RequestBody LoginRequest request,
            HttpServletRequest httpRequest
    ) {
        Map<String, Object> result = authService.login(request.getPassword(), httpRequest);

        boolean success = (boolean) result.get("success");
        if (success) {
            return ResponseEntity.ok(result);
        }

        Boolean isLocked = (Boolean) result.get("isLocked");
        if (isLocked != null && isLocked) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body(result);
        }

        // Check if it's a server config error
        String error = (String) result.get("error");
        if (error != null && error.contains("not configured")) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(result);
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(result);
    }

    @GetMapping("/user")
    public ResponseEntity<Map<String, Object>> getUser(HttpServletRequest request) {
        Map<String, Object> userInfo = authService.getUserInfo(request);
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(userInfo);
    }
}
