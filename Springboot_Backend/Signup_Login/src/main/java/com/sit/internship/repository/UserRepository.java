package com.sit.internship.repository;



import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sit.internship.ddo.User;

public interface UserRepository extends JpaRepository<User, Long>{


	public Optional<User> findByEmail(String email);

}
