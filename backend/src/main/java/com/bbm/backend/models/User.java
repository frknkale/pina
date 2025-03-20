package com.bbm.backend.models;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
@Table(name = "users")
@Data
/*
* because password and is active can be changed repeatedly and doesn't distinguish any user they are excluded
* if any field added or deleted effects the uniqueness of the user they should be considered to be excluded
* */
@EqualsAndHashCode(exclude = {"password", "active"})
public abstract class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;

    //Should be protected by hashcoding the password
    private String password;
    private String email;
    private String phoneNumber;
    private boolean active;
}
