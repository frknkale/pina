package com.bbm.backend.dto;

import lombok.Data;

@Data
public abstract class UserDTO {
    private Long id;
    private String username;
    private String email;
    private String password;
    private String phoneNumber;
    private boolean active;
    // Important: password is not included in DTO for security reasons
}