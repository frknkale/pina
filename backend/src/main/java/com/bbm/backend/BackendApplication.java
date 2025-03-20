package com.bbm.backend;

import com.bbm.backend.models.Customer;
import com.bbm.backend.models.User;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		User user = new Customer();
		SpringApplication.run(BackendApplication.class, args);
	}

}
