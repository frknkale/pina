package com.bbm.backend.services.implementations;

import com.bbm.backend.models.User;
import com.bbm.backend.models.Customer;
import com.bbm.backend.models.Courier;
import com.bbm.backend.models.Restaurant;
import com.bbm.backend.repositories.UserRepository;
import com.bbm.backend.repositories.CustomerRepository;
import com.bbm.backend.repositories.CourierRepository;
import com.bbm.backend.repositories.RestaurantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository<User> userRepository;
    private final CustomerRepository customerRepository;
    private final CourierRepository courierRepository;
    private final RestaurantRepository restaurantRepository;

    public List<User> findAll() {
        List<User> allUsers = new ArrayList<>();
        allUsers.addAll(customerRepository.findAll());
        allUsers.addAll(courierRepository.findAll());
        allUsers.addAll(restaurantRepository.findAll());
        return allUsers;
    }

    public void banUser(Long id) {
        if (customerRepository.existsById(id)) {
            Customer customer = customerRepository.findById(id).get();
            if (!customer.isBanned()) {
                customer.setBanned(true);
                customerRepository.save(customer);
            }
            return;
        }
        if (courierRepository.existsById(id)) {
            Courier courier = courierRepository.findById(id).get();
            if (!courier.isBanned()) {
                courier.setBanned(true);
                courierRepository.save(courier);
            }
            return;
        }
        if (restaurantRepository.existsById(id)) {
            Restaurant restaurant = restaurantRepository.findById(id).get();
            if (!restaurant.isBanned()) {
                restaurant.setBanned(true);
                restaurantRepository.save(restaurant);
            }
        }
    }

    public void unbanUser(Long id) {
        if (customerRepository.existsById(id)) {
            Customer customer = customerRepository.findById(id).get();
            if (customer.isBanned()) {
                customer.setBanned(false);
                customerRepository.save(customer);
            }
            return;
        }
        if (courierRepository.existsById(id)) {
            Courier courier = courierRepository.findById(id).get();
            if (courier.isBanned()) {
                courier.setBanned(false);
                courierRepository.save(courier);
            }
            return;
        }
        if (restaurantRepository.existsById(id)) {
            Restaurant restaurant = restaurantRepository.findById(id).get();
            if (restaurant.isBanned()) {
                restaurant.setBanned(false);
                restaurantRepository.save(restaurant);
            }
        }
    }
}