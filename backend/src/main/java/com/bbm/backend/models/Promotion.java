package com.bbm.backend.models;

import jakarta.persistence.*;

import java.time.LocalDateTime;


// Promotion entity
@Entity
@Table(name = "promotions")
public class Promotion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //Code can be encapsulated by another system
    //like promotion redeem system and its amount can be in a single class
    private String code;
    private String description;
    private double discountAmount;
    private double discountPercentage;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private boolean active;
    private int usageLimit;

    @ManyToOne
    @JoinColumn(name = "restaurant_id")
    private Restaurant restaurant; // Null for platform-wide promotions

    // Getters and setters
}