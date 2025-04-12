package com.bbm.backend.repositories;

import com.bbm.backend.models.Courier;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourierRepository extends UserRepository<Courier> {
    List<Courier> findByAvailableTrue();
    List<Courier> findByApprovedTrue();
    List<Courier> findByRatingGreaterThanEqual(double rating);
}