package com.devlog.dto;

import java.util.Map;

public class LoginResponse {
    private boolean success;
    private String token;
    private Map<String, Object> user;
    private String error;
    private Boolean isLocked;

    public LoginResponse() {}

    // Success response
    public static LoginResponse success(String token, String email) {
        LoginResponse resp = new LoginResponse();
        resp.setSuccess(true);
        resp.setToken(token);
        resp.setUser(Map.of(
            "email", email != null ? email : "Passkey User",
            "isAdmin", true
        ));
        return resp;
    }

    // Error response
    public static LoginResponse error(String error) {
        LoginResponse resp = new LoginResponse();
        resp.setSuccess(false);
        resp.setError(error);
        return resp;
    }

    // Locked error response
    public static LoginResponse locked(String error) {
        LoginResponse resp = new LoginResponse();
        resp.setSuccess(false);
        resp.setError(error);
        resp.setIsLocked(true);
        return resp;
    }

    // Getters and Setters
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public Map<String, Object> getUser() { return user; }
    public void setUser(Map<String, Object> user) { this.user = user; }

    public String getError() { return error; }
    public void setError(String error) { this.error = error; }

    public Boolean getIsLocked() { return isLocked; }
    public void setIsLocked(Boolean isLocked) { this.isLocked = isLocked; }
}
