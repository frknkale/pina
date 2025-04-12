package com.bbm.backend.repositories;

import com.bbm.backend.models.Customer;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CustomerRepository extends UserRepository<Customer> {
    List<Customer> findByRatingGreaterThanEqual(double rating);
}