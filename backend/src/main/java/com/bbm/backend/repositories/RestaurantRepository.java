package com.bbm.backend.repositories;

import com.bbm.backend.utils.enums.CuisineType;
import com.bbm.backend.models.Restaurant;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RestaurantRepository extends UserRepository<Restaurant> {
    List<Restaurant> findByApprovedTrue();
    List<Restaurant> findByCuisineType(CuisineType cuisineType);
    List<Restaurant> findByRatingGreaterThanEqual(double rating);
    List<Restaurant> findByNameContainingIgnoreCase(String name);
}
