package com.sit.internship.ddo;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name="password_reset_tokens")

public class PasswordResetToken {

	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long id;


	private String token;

	@OneToOne(targetEntity=User.class,fetch = FetchType.EAGER)
	@JoinColumn(nullable = false,name="user.id")
	private User user;

	private LocalDateTime expiryDate;


	public Long getId() {
		return id;
	}


	public void setId(Long id) {
		this.id = id;
	}


	public String getToken() {
		return token;
	}


	public void setToken(String token) {
		this.token = token;
	}


	public User getUser() {
		return user;
	}


	public void setUser(User user) {
		this.user = user;
	}


	public LocalDateTime getExpiryDate() {
		return expiryDate;
	}


	public void setExpiryDate(LocalDateTime expiryDate) {
		this.expiryDate = expiryDate;
	}


	public boolean isExpired() {
		return LocalDateTime.now().isAfter(expiryDate);
	}

}
