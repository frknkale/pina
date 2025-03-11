package com.bbm.backend.models;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

// Administrator entity
@Entity
@Table(name = "administrators")
public class Administrator extends User {
    private String adminRole;

    // Getters and setters
}
