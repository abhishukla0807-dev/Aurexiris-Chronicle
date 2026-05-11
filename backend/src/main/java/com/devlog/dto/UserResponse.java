package com.devlog.dto;

import java.util.Map;

public class UserResponse {
    private String email;
    private boolean isAdmin;
    private Map<String, Object> debug;

    public UserResponse() {}

    public UserResponse(String email, boolean isAdmin, Map<String, Object> debug) {
        this.email = email;
        this.isAdmin = isAdmin;
        this.debug = debug;
    }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public boolean getIsAdmin() { return isAdmin; }
    public void setIsAdmin(boolean isAdmin) { this.isAdmin = isAdmin; }

    public Map<String, Object> getDebug() { return debug; }
    public void setDebug(Map<String, Object> debug) { this.debug = debug; }
}
