package com.bbm.backend.repositories;

import com.bbm.backend.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.NoRepositoryBean;

@NoRepositoryBean
public interface UserRepository<T extends User>  extends JpaRepository<T, Long> {
}
