package com.bbm.backend.models;


import jakarta.persistence.*;

import java.time.LocalDateTime;

enum ReviewType{
    RESTAURANT,
    COURIER
}

// Review entity
@Entity
@Table(name = "reviews")
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int rating;
    private String comment;
    private LocalDateTime reviewTime;

    @Enumerated(EnumType.STRING)
    private ReviewType reviewType;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne
    @JoinColumn(name = "restaurant_id")
    private Restaurant restaurant;

    @ManyToOne
    @JoinColumn(name = "courier_id")
    private Courier courier;

    // Getters and setters
}
