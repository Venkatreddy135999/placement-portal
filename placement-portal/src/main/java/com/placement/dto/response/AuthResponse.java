// backend/src/main/java/com/placement/dto/response/AuthResponse.java
package com.placement.dto.response;

import com.placement.model.User;

public class AuthResponse {
    private String accessToken;
    private String refreshToken;
    private String tokenType = "Bearer";
    private Long userId;
    private String email;
    private User.RoleType role;
    
    // Manual getters/setters and builder since Lombok is not working
    public AuthResponse() {}
    
    public AuthResponse(String accessToken, String refreshToken, String tokenType, Long userId, String email, User.RoleType role) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.tokenType = tokenType;
        this.userId = userId;
        this.email = email;
        this.role = role;
    }
    
    public static AuthResponseBuilder builder() {
        return new AuthResponseBuilder();
    }
    
    public String getAccessToken() { return accessToken; }
    public void setAccessToken(String accessToken) { this.accessToken = accessToken; }
    public String getRefreshToken() { return refreshToken; }
    public void setRefreshToken(String refreshToken) { this.refreshToken = refreshToken; }
    public String getTokenType() { return tokenType; }
    public void setTokenType(String tokenType) { this.tokenType = tokenType; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public User.RoleType getRole() { return role; }
    public void setRole(User.RoleType role) { this.role = role; }
    
    public static class AuthResponseBuilder {
        private String accessToken;
        private String refreshToken;
        private String tokenType = "Bearer";
        private Long userId;
        private String email;
        private User.RoleType role;
        
        public AuthResponseBuilder accessToken(String accessToken) { this.accessToken = accessToken; return this; }
        public AuthResponseBuilder refreshToken(String refreshToken) { this.refreshToken = refreshToken; return this; }
        public AuthResponseBuilder tokenType(String tokenType) { this.tokenType = tokenType; return this; }
        public AuthResponseBuilder userId(Long userId) { this.userId = userId; return this; }
        public AuthResponseBuilder email(String email) { this.email = email; return this; }
        public AuthResponseBuilder role(User.RoleType role) { this.role = role; return this; }
        
        public AuthResponse build() {
            return new AuthResponse(accessToken, refreshToken, tokenType, userId, email, role);
        }
    }
}