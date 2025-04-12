package com.bbm.backend.repositories;

import com.bbm.backend.models.Administrator;
import org.springframework.stereotype.Repository;

@Repository
public interface AdministratorRepository extends UserRepository<Administrator> {
}
