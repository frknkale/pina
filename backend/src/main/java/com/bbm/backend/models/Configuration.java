package com.bbm.backend.models;

import jakarta.persistence.*;

// Configuration entity for system-wide settings
@Entity
@Table(name = "configurations")
public class Configuration {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String configKey;
    private String configValue;
    private String description;

    // Getters and setters
}