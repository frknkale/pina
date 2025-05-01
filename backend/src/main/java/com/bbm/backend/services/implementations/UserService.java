package com.bbm.backend.services.implementations;

import com.bbm.backend.models.User;
import com.bbm.backend.repositories.UserRepository;
import com.bbm.backend.util.PasswordUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

	private final UserRepository userRepository;

	public User authenticate(String username, String password) {
		User user = userRepository.findByUsername(username)
				.orElseThrow(() -> new RuntimeException("Invalid username or password"));

		if (!PasswordUtil.matches(password, user.getPassword())) {
			throw new RuntimeException("Invalid username or password");
		}

		return user;
	}
	public List<User> findAll() {
		return userRepository.findAll();
	}
	public void banUser(Long id) {
		if(userRepository.existsById(id)){
			User user = userRepository.findById(id).get();
			if(!user.isBanned()){
				user.setBanned(true);
				userRepository.save(user);
			}
		}
		return;

	}
	public void unbanUser(Long id) {
		if(userRepository.existsById(id)){
			User user = userRepository.findById(id).get();
			if(user.isBanned()){
				user.setBanned(false);
				userRepository.save(user);
			}
		}
		return;

	}

}
