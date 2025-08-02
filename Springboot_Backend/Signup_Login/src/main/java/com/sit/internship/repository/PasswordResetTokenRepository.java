package com.sit.internship.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.sit.internship.ddo.PasswordResetToken;
import com.sit.internship.ddo.User;

import jakarta.transaction.Transactional;

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken,Long> {

	Optional<PasswordResetToken> findByToken(String token);

	@Modifying
	@Transactional
	void deleteByUser(User user);
}
