package com.sit.internship.ddo;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class ResetPasswordRequest {

	@NotBlank(message = "Token is Required")
	private String token;
	
	@NotBlank(message = "Password is Required")
	@Size(min=8, message="Password must be 8 characters long")
	private String newPwd;
	
	@NotBlank(message = "Confirm Password is Required")
	private String confirmPwd;

	public String getToken() {
		return token;
	}

	public void setToken(String token) {
		this.token = token;
	}

	public String getNewPwd() {
		return newPwd;
	}

	public void setNewPwd(String newPwd) {
		this.newPwd = newPwd;
	}

	public String getConfirmPwd() {
		return confirmPwd;
	}

	public void setConfirmPwd(String confirmPwd) {
		this.confirmPwd = confirmPwd;
	}
	
	
}
